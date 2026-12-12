(function () {
  'use strict';

  angular
    .module('zafranSolApp', ['ngRoute'])
    .config(['$routeProvider', '$locationProvider', function ($routeProvider, $locationProvider) {
      $locationProvider.hashPrefix('!');

      $routeProvider
        .when('/login', {
          templateUrl: 'app/views/login.html',
          controller: 'LoginCtrl'
        })
        .when('/user', {
          templateUrl: 'app/views/user.html',
          controller: 'UserCtrl',
          requiresAuth: true
        })
        .when('/admin', {
          templateUrl: 'app/views/admin.html',
          controller: 'AdminCtrl',
          requiresAuth: true,
          requiresAdmin: true
        })
        .otherwise({
          redirectTo: '/login'
        });
    }])
    .run(['$rootScope', '$location', 'AuthService', function ($rootScope, $location, AuthService) {
      $rootScope.$on('$routeChangeStart', function (event, next) {
        var user = AuthService.getUser();

        if (next.requiresAuth && !user) {
          event.preventDefault();
          $location.path('/login');
          return;
        }

        if (next.requiresAdmin && (!user || user.role !== 'admin')) {
          event.preventDefault();
          $location.path(user ? '/user' : '/login');
        }
      });
    }]);
})();
