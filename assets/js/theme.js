(function () {
	var api = window.__superjeffcTheme;
	if (!api) return;

	var ORDER = ['system', 'light', 'dark'];

	function bindToggles() {
		api.syncControls();

		var groups = document.querySelectorAll('.theme-toggle');
		groups.forEach(function (group) {
			var buttons = Array.prototype.slice.call(group.querySelectorAll('[data-theme-option]'));

			buttons.forEach(function (btn) {
				btn.addEventListener('click', function () {
					var option = btn.getAttribute('data-theme-option');
					api.setPreference(option);
				});

				btn.addEventListener('keydown', function (event) {
					var currentIndex = ORDER.indexOf(btn.getAttribute('data-theme-option'));
					if (currentIndex === -1) return;

					var nextIndex = null;
					if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
						nextIndex = (currentIndex + 1) % ORDER.length;
					} else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
						nextIndex = (currentIndex - 1 + ORDER.length) % ORDER.length;
					} else if (event.key === 'Home') {
						nextIndex = 0;
					} else if (event.key === 'End') {
						nextIndex = ORDER.length - 1;
					}

					if (nextIndex !== null) {
						event.preventDefault();
						var nextOption = ORDER[nextIndex];
						api.setPreference(nextOption);
						var target = group.querySelector('[data-theme-option="' + nextOption + '"]');
						if (target) target.focus();
					}
				});
			});
		});
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', bindToggles);
	} else {
		bindToggles();
	}
})();
