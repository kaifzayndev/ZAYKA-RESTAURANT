(function () {
  'use strict';

  angular
    .module('zafranSolApp')
    .controller('AdminCtrl', ['$scope', '$interval', 'ApiService', 'ToastService',
      function ($scope, $interval, ApiService, ToastService) {
        $scope.activeTab = 'reservations';
        $scope.reservations = [];
        $scope.menuItems = [];
        $scope.tables = [];
        $scope.orders = [];
        $scope.users = [];

        $scope.categories = ['Mezze & Kebabs', 'Dum Biryani & Mains', 'Tandoor & Tagine', 'Shahi Desserts', 'Kahwa & Sharbat'];
        $scope.zones = ['Diwan Courtyard', 'Majlis Lounge', 'Shahi Terrace', 'Dastarkhwan Private'];

        $scope.newDish = {
          name: '',
          subtitle: '',
          category: 'Mezze & Kebabs',
          description: '',
          price: 550,
          imageUrl: 'images/biryani.jpg',
          available: true
        };

        $scope.newTable = {
          number: '',
          zone: 'Diwan Courtyard',
          capacity: 4,
          status: 'available'
        };

        function loadAll() {
          ApiService.getReservations().then(function (d) {
            var activeTag = document.activeElement && document.activeElement.tagName;
            if (activeTag !== 'INPUT') {
              $scope.reservations = d;
            }
          });
          ApiService.getMenu().then(function (d) { $scope.menuItems = d; });
          ApiService.getTables().then(function (d) { $scope.tables = d; });
          ApiService.getOrders().then(function (d) { $scope.orders = d; });
          ApiService.getUsers().then(function (d) { $scope.users = d; });
        }

        loadAll();

        // Real-time sync with MongoDB Atlas every 4 seconds
        var syncTimer = $interval(loadAll, 4000);
        $scope.$on('$destroy', function () {
          if (syncTimer) $interval.cancel(syncTimer);
        });

        $scope.visibleReservations = function () {
          return $scope.reservations.filter(function (r) { return !r.hiddenFromAdmin; });
        };

        $scope.pendingReservationsCount = function () {
          return $scope.visibleReservations().filter(function (r) { return r.status === 'pending'; }).length;
        };

        $scope.availableTablesCount = function () {
          return $scope.tables.filter(function (t) { return t.status === 'available'; }).length;
        };

        $scope.totalRevenue = function () {
          return $scope.visibleOrders()
            .filter(function (o) { return o.status !== 'cancelled'; })
            .reduce(function (sum, o) { return sum + (o.totalAmount || 0); }, 0);
        };

        $scope.updateReservationStatus = function (res, status) {
          ApiService.updateReservation(res._id, { status: status, tableNumber: res.tableNumber })
            .then(function () {
              ToastService.show('Reservation marked as ' + status, 'success');
              loadAll();
            })
            .catch(function () {
              ToastService.show('Failed to update reservation', 'error');
            });
        };

        $scope.removeReservation = function (id) {
          ApiService.deleteReservation(id).then(function () {
            ToastService.show('Reservation removed', 'success');
            loadAll();
          });
        };

        $scope.addDish = function () {
          ApiService.createMenuItem($scope.newDish)
            .then(function () {
              ToastService.show('Dish added to menu', 'success');
              $scope.newDish = {
                name: '',
                subtitle: '',
                category: 'Mezze & Kebabs',
                description: '',
                price: 550,
                imageUrl: 'images/biryani.jpg',
                available: true
              };
              loadAll();
            })
            .catch(function (err) {
              ToastService.show((err.data && err.data.message) || 'Could not add dish', 'error');
            });
        };

        $scope.editingDish = null;

        $scope.startEditDish = function (dish) {
          $scope.editingDish = angular.copy(dish);
          window.scrollTo({ top: 180, behavior: 'smooth' });
        };

        $scope.cancelEditDish = function () {
          $scope.editingDish = null;
        };

        $scope.saveEditDish = function () {
          if (!$scope.editingDish) return;
          ApiService.updateMenuItem($scope.editingDish._id, $scope.editingDish)
            .then(function () {
              ToastService.show('Updated ' + $scope.editingDish.name, 'success');
              $scope.editingDish = null;
              loadAll();
            })
            .catch(function (err) {
              ToastService.show((err.data && err.data.message) || 'Could not update dish', 'error');
            });
        };

        $scope.removeDish = function (id) {
          ApiService.deleteMenuItem(id).then(function () {
            ToastService.show('Dish deleted', 'success');
            loadAll();
          });
        };

        $scope.addTable = function () {
          ApiService.createTable($scope.newTable)
            .then(function () {
              ToastService.show('Table added to floor plan', 'success');
              $scope.newTable = { number: '', zone: 'Diwan Courtyard', capacity: 4, status: 'available' };
              loadAll();
            })
            .catch(function (err) {
              ToastService.show((err.data && err.data.message) || 'Could not add table', 'error');
            });
        };

        $scope.setTableStatus = function (table, status) {
          ApiService.updateTable(table._id, { status: status }).then(function () {
            ToastService.show('Table ' + table.number + ' is now ' + status, 'success');
            loadAll();
          });
        };

        $scope.removeTable = function (id) {
          ApiService.deleteTable(id).then(function () {
            ToastService.show('Table removed', 'success');
            loadAll();
          });
        };

        $scope.visibleOrders = function () {
          return $scope.orders.filter(function (o) { return !o.hiddenFromAdmin; });
        };

        $scope.setOrderStatus = function (order, status) {
          ApiService.updateOrder(order._id, { status: status }).then(function () {
            ToastService.show('Order updated to ' + status, 'success');
            loadAll();
          });
        };

        $scope.removeOrder = function (id) {
          ApiService.deleteOrder(id).then(function () {
            ToastService.show('Order cleared from kitchen queue', 'success');
            loadAll();
          });
        };
      }
    ]);
})();
