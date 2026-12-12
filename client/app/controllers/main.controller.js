(function () {
  'use strict';

  angular
    .module('zafranSolApp')
    .controller('MainCtrl', ['$scope', '$rootScope', '$location', 'AuthService', 'ApiService',
      function ($scope, $rootScope, $location, AuthService, ApiService) {
        $rootScope.currentUser = AuthService.getUser();
        $scope.dbChecked = false;
        $scope.dbConnected = true;
        $scope.accountMenuOpen = false;

        if (AuthService.getToken()) {
          AuthService.refreshMe();
        }

        $scope.getInitials = function (name) {
          if (!name) return 'U';
          var parts = name.trim().split(/\s+/);
          if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
          return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
        };

        $scope.toggleAccountMenu = function ($event) {
          if ($event) $event.stopPropagation();
          $scope.accountMenuOpen = !$scope.accountMenuOpen;
        };

        $scope.closeAccountMenu = function () {
          $scope.accountMenuOpen = false;
        };

        angular.element(document).on('click', function () {
          if ($scope.accountMenuOpen) {
            $scope.$apply(function () {
              $scope.accountMenuOpen = false;
            });
          }
        });

        ApiService.health()
          .then(function (res) {
            $scope.dbChecked = true;
            $scope.dbConnected = !!res.dbConnected;
          })
          .catch(function () {
            $scope.dbChecked = true;
            $scope.dbConnected = false;
          });

        $scope.logout = function () {
          $scope.accountMenuOpen = false;
          AuthService.logout();
          $location.path('/login');
        };

        $scope.goHome = function ($event) {
          if ($event) $event.preventDefault();
          $scope.accountMenuOpen = false;
          window.location.assign('/');
        };
      }
    ]);
})();
