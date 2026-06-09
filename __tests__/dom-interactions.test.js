/**
 * @jest-environment jsdom
 */
const utils = require('../js/utils');

describe('DOM-based interactions', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  describe('isScrolledIntoView with DOM elements', () => {
    it('correctly evaluates a real-like element mock', () => {
      var elem = {
        offset: () => ({ top: 300 }),
        outerHeight: () => 100,
      };
      // Element from 300 to 400, viewport from 200 to 700
      expect(utils.isScrolledIntoView(elem, 200, 500)).toBe(true);
    });

    it('returns false for element far below viewport', () => {
      var elem = {
        offset: () => ({ top: 2000 }),
        outerHeight: () => 100,
      };
      expect(utils.isScrolledIntoView(elem, 0, 768)).toBe(false);
    });
  });

  describe('parseDimension with typical responsive values', () => {
    it('handles mobile viewport (375x667)', () => {
      expect(utils.parseDimension('100vh', 375, 667, 375)).toBe(667);
      expect(utils.parseDimension('50vw', 375, 667, 375)).toBe(187.5);
      expect(utils.parseDimension('100%', 375, 667, 375)).toBe(375);
    });

    it('handles tablet viewport (768x1024)', () => {
      expect(utils.parseDimension('100vh', 768, 1024, 768)).toBe(1024);
      expect(utils.parseDimension('50%', 768, 1024, 768)).toBe(384);
    });

    it('handles desktop viewport (1920x1080)', () => {
      expect(utils.parseDimension('100vw', 1920, 1080, 1920)).toBe(1920);
      expect(utils.parseDimension('50vh', 1920, 1080, 1920)).toBe(540);
    });
  });

  describe('copyright year update simulation', () => {
    it('sets the current year into a copyright element', () => {
      document.body.innerHTML = '<span class="copyright-year"></span>';
      var el = document.querySelector('.copyright-year');
      el.textContent = new Date().getFullYear().toString();
      expect(el.textContent).toBe(new Date().getFullYear().toString());
    });
  });

  describe('IE class application simulation', () => {
    it('applies IE 11 classes to html element', () => {
      var classes = utils.getIEClasses(11);
      classes.forEach(function (cls) {
        document.documentElement.classList.add(cls);
      });
      expect(document.documentElement.classList.contains('ie-11')).toBe(true);
    });

    it('applies Edge classes to html element', () => {
      var classes = utils.getIEClasses(12);
      classes.forEach(function (cls) {
        document.documentElement.classList.add(cls);
      });
      expect(document.documentElement.classList.contains('ie-edge')).toBe(true);
    });

    it('applies no classes for non-IE browsers', () => {
      var classes = utils.getIEClasses(false);
      expect(classes.length).toBe(0);
    });
  });

  describe('Mac OS class application simulation', () => {
    it('adds mac-os class when on Mac', () => {
      if (utils.isMacOS('MacIntel')) {
        document.documentElement.classList.add('mac-os');
      }
      expect(document.documentElement.classList.contains('mac-os')).toBe(true);
    });

    it('does not add mac-os class on Windows', () => {
      document.documentElement.classList.remove('mac-os');
      if (utils.isMacOS('Win32')) {
        document.documentElement.classList.add('mac-os');
      }
      expect(document.documentElement.classList.contains('mac-os')).toBe(false);
    });
  });

  describe('form validation DOM simulation', () => {
    beforeEach(() => {
      document.body.innerHTML = `
        <form class="rd-mailform">
          <div class="form-wrap">
            <input type="text" class="form-control" data-constraints="@Required" value="" />
            <span class="form-validation"></span>
          </div>
          <div class="form-wrap">
            <input type="email" class="form-control" data-constraints="@Email" value="" />
            <span class="form-validation"></span>
          </div>
          <div class="form-wrap">
            <input type="tel" class="form-control" value="" />
            <span class="form-validation"></span>
          </div>
          <div id="form-output"></div>
        </form>
      `;
    });

    it('phone validation on form fields', () => {
      var phoneInput = document.querySelector('input[type="tel"]');
      phoneInput.value = '+55 (11) 99999-9999';
      expect(utils.isValidPhoneNumber(phoneInput.value)).toBe(true);

      phoneInput.value = 'abc';
      expect(utils.isValidPhoneNumber(phoneInput.value)).toBe(false);
    });

    it('validates empty phone fields as valid', () => {
      var phoneInput = document.querySelector('input[type="tel"]');
      phoneInput.value = '';
      expect(utils.isValidPhoneNumber(phoneInput.value)).toBe(true);
    });

    it('form output element receives mail form messages', () => {
      var output = document.getElementById('form-output');
      output.textContent = utils.getMailFormMessage('MF000');
      expect(output.textContent).toBe('Successfully sent!');

      output.textContent = utils.getMailFormMessage('MF001');
      expect(output.textContent).toBe('Recipients are not set!');
    });

    it('form output shows error for invalid result codes', () => {
      var output = document.getElementById('form-output');
      output.textContent = utils.getMailFormMessage('bad');
      expect(output.textContent).toBe('Aw, snap! Something went wrong.');
    });
  });

  describe('preloader simulation', () => {
    it('adds and removes loaded class', () => {
      document.body.innerHTML = '<div class="preloader"></div>';
      var preloader = document.querySelector('.preloader');

      preloader.classList.add('loaded');
      expect(preloader.classList.contains('loaded')).toBe(true);

      preloader.classList.remove('loaded');
      expect(preloader.classList.contains('loaded')).toBe(false);
    });
  });

  describe('page transition link filtering', () => {
    it('filters navigation links correctly', () => {
      document.body.innerHTML = `
        <nav>
          <a href="about.html">About</a>
          <a href="#section">Section</a>
          <a href="tel:+55119999">Phone</a>
          <a href="mailto:test@test.com">Email</a>
          <a href="https://external.com">External</a>
          <a href="contact-us.html">Contact</a>
        </nav>
      `;
      var links = document.querySelectorAll('a');
      var transitionLinks = [];
      var nonTransitionLinks = [];

      links.forEach(function (link) {
        if (utils.isTransitionLink(link.getAttribute('href'))) {
          transitionLinks.push(link.getAttribute('href'));
        } else {
          nonTransitionLinks.push(link.getAttribute('href'));
        }
      });

      expect(transitionLinks).toEqual(['about.html', 'contact-us.html']);
      expect(nonTransitionLinks).toEqual([
        '#section',
        'tel:+55119999',
        'mailto:test@test.com',
        'https://external.com',
      ]);
    });
  });

  describe('tooltip placement for responsive design', () => {
    it('uses bottom on mobile widths', () => {
      expect(utils.getTooltipPlacement('top', 320)).toBe('bottom');
      expect(utils.getTooltipPlacement('top', 375)).toBe('bottom');
      expect(utils.getTooltipPlacement('top', 414)).toBe('bottom');
    });

    it('uses given placement on tablet and desktop widths', () => {
      expect(utils.getTooltipPlacement('top', 576)).toBe('top');
      expect(utils.getTooltipPlacement('right', 768)).toBe('right');
      expect(utils.getTooltipPlacement('left', 1024)).toBe('left');
      expect(utils.getTooltipPlacement('bottom', 1440)).toBe('bottom');
    });
  });

  describe('owl carousel responsive config with DOM-like attrs', () => {
    it('reads items from element-like attribute map', () => {
      var el = document.createElement('div');
      el.setAttribute('data-items', '1');
      el.setAttribute('data-sm-items', '2');
      el.setAttribute('data-md-items', '3');
      el.setAttribute('data-lg-items', '4');
      el.setAttribute('data-xl-items', '5');

      var config = utils.buildOwlResponsiveConfig(function (name) {
        return el.getAttribute(name);
      });

      expect(config[0].items).toBe(1);
      expect(config[576].items).toBe(2);
      expect(config[768].items).toBe(3);
      expect(config[992].items).toBe(4);
      expect(config[1200].items).toBe(5);
    });

    it('reads margin from element attributes', () => {
      var el = document.createElement('div');
      el.setAttribute('data-margin', '20');
      el.setAttribute('data-lg-margin', '30');

      var config = utils.buildOwlResponsiveConfig(function (name) {
        return el.getAttribute(name);
      });

      expect(config[0].margin).toBe(20);
      expect(config[992].margin).toBe(30);
    });
  });

  describe('coordinate parsing for Google Maps integration', () => {
    it('parses typical map marker coordinates', () => {
      var result = utils.parseCoordinates('{"lat":-23.5505,"lng":-46.6333}');
      expect(result).toEqual({ lat: -23.5505, lng: -46.6333 });
    });

    it('returns null for address strings (non-JSON)', () => {
      var result = utils.parseCoordinates('São Paulo, Brazil');
      expect(result).toBeNull();
    });

    it('returns null for partial coordinate objects', () => {
      expect(utils.parseCoordinates('{"lat":-23.5}')).toBeNull();
      expect(utils.parseCoordinates('{"lng":-46.6}')).toBeNull();
    });
  });

  describe('mobile device detection in real-world scenarios', () => {
    var mobileUAs = [
      'Mozilla/5.0 (Linux; Android 13; SM-G991B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.6099.144 Mobile Safari/537.36',
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Mobile/15E148 Safari/604.1',
      'Mozilla/5.0 (iPad; CPU OS 17_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Mobile/15E148 Safari/604.1',
    ];

    var desktopUAs = [
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_2) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Safari/605.1.15',
      'Mozilla/5.0 (X11; Linux x86_64; rv:121.0) Gecko/20100101 Firefox/121.0',
    ];

    mobileUAs.forEach(function (ua) {
      it('identifies "' + ua.substring(0, 40) + '..." as mobile', () => {
        expect(utils.isMobileDevice(ua)).toBe(true);
      });
    });

    desktopUAs.forEach(function (ua) {
      it('identifies "' + ua.substring(0, 40) + '..." as desktop', () => {
        expect(utils.isMobileDevice(ua)).toBe(false);
      });
    });
  });
});
