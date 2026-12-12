(function () {
  'use strict';

  angular
    .module('zafranSolApp')
    .controller('UserCtrl', ['$scope', '$interval', 'ApiService', 'AuthService', 'ToastService',
      function ($scope, $interval, ApiService, AuthService, ToastService) {
        $scope.user = AuthService.getUser();
        $scope.activeTab = 'menu';
        $scope.categories = ['All', 'Mezze & Kebabs', 'Dum Biryani & Mains', 'Tandoor & Tagine', 'Shahi Desserts', 'Kahwa & Sharbat'];
        $scope.selectedCategory = 'All';
        $scope.menuFilter = { searchQuery: '' };

        $scope.menuItems = [];
        $scope.tables = [];
        $scope.reservations = [];
        $scope.orders = [];

        var CART_KEY = 'zafran_noor_cart_' + ($scope.user && $scope.user.id ? $scope.user.id : 'guest');

        function loadSavedCart() {
          try {
            var raw = localStorage.getItem(CART_KEY);
            return raw ? JSON.parse(raw) : [];
          } catch (e) {
            return [];
          }
        }

        function saveCart() {
          localStorage.setItem(CART_KEY, JSON.stringify($scope.cart));
        }

        $scope.cart = loadSavedCart();
        $scope.orderForm = {
          orderType: 'Delivery',
          phone: '',
          deliveryAddress: '',
          tableNumber: 'D-01',
          notes: ''
        };

        var today = new Date().toISOString().split('T')[0];
        $scope.reservationForm = {
          guestName: $scope.user ? $scope.user.name : '',
          guestEmail: $scope.user ? $scope.user.email : '',
          phone: '',
          date: today,
          timeSlot: '08:00 PM',
          partySize: 2,
          zone: 'Diwan Courtyard',
          tableNumber: '',
          specialRequests: ''
        };

        $scope.zones = ['Diwan Courtyard', 'Majlis Lounge', 'Shahi Terrace', 'Dastarkhwan Private'];
        $scope.timeSlots = [
          '12:30 PM',
          '01:00 PM',
          '02:00 PM',
          '06:30 PM',
          '07:30 PM',
          '08:00 PM',
          '09:00 PM',
          '10:00 PM',
          '11:00 PM'
        ];

        function loadAll() {
          ApiService.getMenu().then(function (data) {
            $scope.menuItems = data;
          });
          ApiService.getTables().then(function (data) {
            $scope.tables = data;
          });
          ApiService.getReservations().then(function (data) {
            $scope.reservations = data;
          });
          ApiService.getOrders().then(function (data) {
            $scope.orders = data;
          });
        }

        $scope.tablesInSelectedZone = function () {
          return $scope.tables.filter(function (t) {
            return t.zone === $scope.reservationForm.zone;
          });
        };

        $scope.selectTable = function (table) {
          if (table.status !== 'available') return;
          $scope.reservationForm.tableNumber = table.number;
        };

        $scope.onZoneChange = function () {
          $scope.reservationForm.tableNumber = '';
        };

        loadAll();

        // Real-time sync with MongoDB Atlas every 4 seconds
        var syncTimer = $interval(loadAll, 4000);
        $scope.$on('$destroy', function () {
          if (syncTimer) $interval.cancel(syncTimer);
        });

        $scope.filterCategory = function (cat) {
          $scope.selectedCategory = cat;
        };

        $scope.filteredMenu = function () {
          return $scope.menuItems.filter(function (item) {
            if (!item.available) return false;
            var matchesCat = $scope.selectedCategory === 'All' || item.category === $scope.selectedCategory;
            var q = ($scope.menuFilter.searchQuery || '').toLowerCase().trim();
            var matchesSearch = !q ||
              item.name.toLowerCase().indexOf(q) !== -1 ||
              (item.subtitle && item.subtitle.toLowerCase().indexOf(q) !== -1) ||
              item.description.toLowerCase().indexOf(q) !== -1;
            return matchesCat && matchesSearch;
          });
        };

        $scope.cartCount = function () {
          return $scope.cart.reduce(function (sum, item) {
            return sum + item.quantity;
          }, 0);
        };

        $scope.addToCart = function (dish) {
          var existing = $scope.cart.find(function (c) { return c.menuItem === dish._id; });
          if (existing) {
            existing.quantity += 1;
          } else {
            $scope.cart.push({
              menuItem: dish._id,
              name: dish.name,
              price: dish.price,
              quantity: 1
            });
          }
          ToastService.show('Added ' + dish.name + ' to cart', 'success');
          saveCart();
        };

        $scope.updateQty = function (item, delta) {
          item.quantity += delta;
          if (item.quantity <= 0) {
            $scope.cart = $scope.cart.filter(function (c) { return c !== item; });
          }
          saveCart();
        };

        $scope.cartTotal = function () {
          return $scope.cart.reduce(function (sum, item) {
            return sum + item.price * item.quantity;
          }, 0);
        };

        function formatIndianPhone(raw) {
          var digits = (raw || '').replace(/^\+?91\s*/, '').trim();
          return digits ? '+91 ' + digits : '';
        }

        $scope.placeOrder = function () {
          if (!$scope.cart.length) return;
          if (!$scope.orderForm.phone || !$scope.orderForm.phone.trim()) {
            ToastService.show('Please enter your +91 mobile number', 'error');
            return;
          }
          if ($scope.orderForm.orderType === 'Delivery' && !$scope.orderForm.deliveryAddress.trim()) {
            ToastService.show('Please enter a delivery address', 'error');
            return;
          }
          ApiService.createOrder({
            items: $scope.cart,
            orderType: $scope.orderForm.orderType,
            phone: formatIndianPhone($scope.orderForm.phone),
            deliveryAddress: $scope.orderForm.orderType === 'Delivery' ? $scope.orderForm.deliveryAddress.trim() : '',
            tableNumber: $scope.orderForm.orderType === 'Dine-In' ? $scope.orderForm.tableNumber : $scope.orderForm.orderType,
            notes: $scope.orderForm.notes
          })
            .then(function () {
              $scope.cart = [];
              saveCart();
              $scope.orderForm.phone = '';
              $scope.orderForm.notes = '';
              $scope.orderForm.deliveryAddress = '';
              ToastService.show('Order placed! Preparing your feast.', 'success');
              $scope.activeTab = 'orders';
              loadAll();
            })
            .catch(function (err) {
              ToastService.show((err.data && err.data.message) || 'Could not place order', 'error');
            });
        };

        $scope.bookTable = function () {
          if (!$scope.reservationForm.phone || !$scope.reservationForm.phone.trim()) {
            ToastService.show('Please enter your +91 mobile number', 'error');
            return;
          }
          if (!$scope.reservationForm.tableNumber) {
            ToastService.show('Please select an available table', 'error');
            return;
          }
          var payload = angular.copy($scope.reservationForm);
          payload.phone = formatIndianPhone($scope.reservationForm.phone);
          ApiService.createReservation(payload)
            .then(function () {
              ToastService.show('Table ' + $scope.reservationForm.tableNumber + ' reserved!', 'success');
              $scope.reservationForm.specialRequests = '';
              $scope.reservationForm.tableNumber = '';
              $scope.activeTab = 'reservations';
              loadAll();
            })
            .catch(function (err) {
              ToastService.show((err.data && err.data.message) || 'Reservation failed', 'error');
            });
        };

        $scope.cancelReservation = function (id) {
          ApiService.updateReservation(id, { status: 'cancelled' })
            .then(function () {
              ToastService.show('Reservation cancelled', 'success');
              loadAll();

        // Real-time sync with MongoDB Atlas every 4 seconds
        var syncTimer = $interval(loadAll, 4000);
        $scope.$on('$destroy', function () {
          if (syncTimer) $interval.cancel(syncTimer);
        });
            })
            .catch(function (err) {
              ToastService.show((err.data && err.data.message) || 'Could not cancel', 'error');
            });
        };
      }
    ]);
})();
