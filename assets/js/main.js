(function($) {

    // Function to clear the form fields
    function clearForm(formId) {
        var form = document.getElementById(formId);
        if (form) {
            form.reset();
        }
    }

    var $window = $(window),
        $body = $('body'),
        $sidebar = $('#sidebar');

    // Breakpoints setup
    breakpoints({
        xlarge: ['1281px', '1680px'],
        large: ['981px', '1280px'],
        medium: ['737px', '980px'],
        small: ['481px', '736px'],
        xsmall: [null, '480px']
    });

    // Internet Explorer adjustments
    if (browser.name == 'ie') {
        $body.addClass('is-ie');
    }

    // Preload adjustments
    $window.on('load', function() {
        window.setTimeout(function() {
            $body.removeClass('is-preload');
        }, 100);
    });

    // Form submission and clearing logic
    $('form').on('click', '.submit', function(event) {
        event.stopPropagation();
        event.preventDefault();

        var form = $(this).parents('form');
        form.submit();

        clearForm(form.attr('id')); // Assuming your form has an ID.
    });

    // Sidebar adjustments
    if ($sidebar.length > 0) {
        // Logic for sidebar links
        $sidebar.find('a').addClass('scrolly')
            .on('click', function() {
                // ... existing logic ...
            })
            .each(function() {
                // ... existing logic ...
            });
    }

    // Scrolly adjustments
    $('.scrolly').scrolly({
        speed: 1000,
        offset: function() {
            if (breakpoints.active('<=large') && !breakpoints.active('<=small') && $sidebar.length > 0) {
                return $sidebar.height();
            }
            return 0;
        }
    });

    // Spotlight section adjustments
    $('.spotlights > section')
        .scrollex({
            mode: 'middle',
            top: '-10vh',
            bottom: '-10vh',
            initialize: function() {
                $(this).addClass('inactive');
            },
            enter: function() {
                $(this).removeClass('inactive');
            }
        })
        .each(function() {
            var $this = $(this),
                $image = $this.find('.image'),
                $img = $image.find('img');

            $image.css('background-image', 'url(' + $img.attr('src') + ')');
            if (x = $img.data('position')) {
                $image.css('background-position', x);
            }
            $img.hide();
        });

    // Features section adjustments
    $('.features')
        .scrollex({
            mode: 'middle',
            top: '-20vh',
            bottom: '-20vh',
            initialize: function() {
                $(this).addClass('inactive');
            },
            enter: function() {
                $(this).removeClass('inactive');
            }
        });

})(jQuery);
