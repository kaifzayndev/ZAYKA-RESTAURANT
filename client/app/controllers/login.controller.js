(function () {
  'use strict';

  angular
    .module('zafranSolApp')
    .controller('LoginCtrl', ['$scope', '$location', 'AuthService', 'ToastService',
      function ($scope, $location, AuthService, ToastService) {
        var existingUser = AuthService.getUser();
        if (existingUser) {
          $location.path(existingUser.role === 'admin' ? '/admin' : '/user');
          return;
        }

        $scope.portalRole = 'user'; // 'user' or 'admin'
        $scope.mode = 'login';      // 'login' or 'register'
        $scope.loading = false;
        $scope.errorMessage = '';

        $scope.form = {
          name: '',
          email: '',
          password: ''
        };

        $scope.setPortalRole = function (role) {
          $scope.portalRole = role;
          $scope.errorMessage = '';
        };

        $scope.toggleMode = function () {
          $scope.mode = $scope.mode === 'login' ? 'register' : 'login';
          $scope.errorMessage = '';
        };

        $scope.submit = function () {
          $scope.errorMessage = '';
          $scope.loading = true;

          var action;
          if ($scope.mode === 'register') {
            action = AuthService.register({
              name: $scope.form.name,
              email: $scope.form.email,
              password: $scope.form.password,
              role: $scope.portalRole
            });
          } else {
            action = AuthService.login({
              email: $scope.form.email,
              password: $scope.form.password
            });
          }

          action
            .then(function (res) {
              ToastService.show('Welcome to Zafrán Zayka, ' + res.user.name, 'success');
              $location.path(res.user.role === 'admin' ? '/admin' : '/user');
            })
            .catch(function (err) {
              $scope.errorMessage = (err.data && err.data.message) || 'Authentication failed. Check server connection.';
            })
            .finally(function () {
              $scope.loading = false;
            });
        };
      }
    ]);
})();
