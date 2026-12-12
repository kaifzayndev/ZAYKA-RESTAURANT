(function () {
  'use strict';

  var API_BASE = 'http://localhost:5000/api';
  if (window.location.port === '5000') {
    API_BASE = '/api';
  }

  angular
    .module('zafranSolApp')
    .factory('ToastService', ['$rootScope', '$timeout', function ($rootScope, $timeout) {
      var timer;
      $rootScope.toast = { message: '', type: 'success' };

      return {
        show: function (message, type) {
          if (timer) $timeout.cancel(timer);
          $rootScope.toast = { message: message, type: type || 'success' };
          timer = $timeout(function () {
            $rootScope.toast.message = '';
          }, 3600);
        }
      };
    }])
    .factory('AuthService', ['$http', '$rootScope', function ($http, $rootScope) {
      var TOKEN_KEY = 'zafran_sol_token';
      var USER_KEY = 'zafran_sol_user';

      function saveSession(token, user) {
        localStorage.setItem(TOKEN_KEY, token);
        localStorage.setItem(USER_KEY, JSON.stringify(user));
        $rootScope.currentUser = user;
      }

      return {
        getToken: function () {
          return localStorage.getItem(TOKEN_KEY);
        },
        getUser: function () {
          try {
            var raw = localStorage.getItem(USER_KEY);
            return raw ? JSON.parse(raw) : null;
          } catch (e) {
            return null;
          }
        },
        refreshMe: function () {
          var token = localStorage.getItem(TOKEN_KEY);
          if (!token) return null;
          return $http.get(API_BASE + '/auth/me', {
            headers: { Authorization: 'Bearer ' + token }
          }).then(function (res) {
            saveSession(token, res.data.user);
            return res.data.user;
          });
        },
        login: function (credentials) {
          return $http.post(API_BASE + '/auth/login', credentials).then(function (res) {
            saveSession(res.data.token, res.data.user);
            return res.data;
          });
        },
        register: function (payload) {
          return $http.post(API_BASE + '/auth/register', payload).then(function (res) {
            saveSession(res.data.token, res.data.user);
            return res.data;
          });
        },
        logout: function () {
          localStorage.removeItem(TOKEN_KEY);
          localStorage.removeItem(USER_KEY);
          $rootScope.currentUser = null;
        }
      };
    }])
    .factory('ApiService', ['$http', 'AuthService', function ($http, AuthService) {
      function authHeaders() {
        var token = AuthService.getToken();
        return token ? { Authorization: 'Bearer ' + token } : {};
      }

      return {
        health: function () {
          return $http.get(API_BASE + '/health').then(function (r) { return r.data; });
        },
        // Menu
        getMenu: function (category) {
          var q = category && category !== 'All' ? '?category=' + encodeURIComponent(category) : '';
          return $http.get(API_BASE + '/menu' + q).then(function (r) { return r.data; });
        },
        createMenuItem: function (data) {
          return $http.post(API_BASE + '/menu', data, { headers: authHeaders() }).then(function (r) { return r.data; });
        },
        updateMenuItem: function (id, data) {
          return $http.put(API_BASE + '/menu/' + id, data, { headers: authHeaders() }).then(function (r) { return r.data; });
        },
        deleteMenuItem: function (id) {
          return $http.delete(API_BASE + '/menu/' + id, { headers: authHeaders() }).then(function (r) { return r.data; });
        },
        // Tables
        getTables: function () {
          return $http.get(API_BASE + '/tables').then(function (r) { return r.data; });
        },
        createTable: function (data) {
          return $http.post(API_BASE + '/tables', data, { headers: authHeaders() }).then(function (r) { return r.data; });
        },
        updateTable: function (id, data) {
          return $http.patch(API_BASE + '/tables/' + id, data, { headers: authHeaders() }).then(function (r) { return r.data; });
        },
        deleteTable: function (id) {
          return $http.delete(API_BASE + '/tables/' + id, { headers: authHeaders() }).then(function (r) { return r.data; });
        },
        // Reservations
        getReservations: function () {
          return $http.get(API_BASE + '/reservations', { headers: authHeaders() }).then(function (r) { return r.data; });
        },
        createReservation: function (data) {
          return $http.post(API_BASE + '/reservations', data, { headers: authHeaders() }).then(function (r) { return r.data; });
        },
        updateReservation: function (id, data) {
          return $http.patch(API_BASE + '/reservations/' + id, data, { headers: authHeaders() }).then(function (r) { return r.data; });
        },
        deleteReservation: function (id) {
          return $http.delete(API_BASE + '/reservations/' + id, { headers: authHeaders() }).then(function (r) { return r.data; });
        },
        // Orders
        getOrders: function () {
          return $http.get(API_BASE + '/orders', { headers: authHeaders() }).then(function (r) { return r.data; });
        },
        createOrder: function (data) {
          return $http.post(API_BASE + '/orders', data, { headers: authHeaders() }).then(function (r) { return r.data; });
        },
        updateOrder: function (id, data) {
          return $http.patch(API_BASE + '/orders/' + id, data, { headers: authHeaders() }).then(function (r) { return r.data; });
        },
        deleteOrder: function (id) {
          return $http.delete(API_BASE + '/orders/' + id, { headers: authHeaders() }).then(function (r) { return r.data; });
        },
        // Users (Admin)
        getUsers: function () {
          return $http.get(API_BASE + '/auth/users', { headers: authHeaders() }).then(function (r) { return r.data; });
        }
      };
    }]);
})();
