const utils = require('../js/utils');

describe('formatIndex', () => {
  it('pads single-digit numbers with a leading zero', () => {
    expect(utils.formatIndex(1)).toBe('01');
    expect(utils.formatIndex(0)).toBe('00');
    expect(utils.formatIndex(9)).toBe('09');
  });

  it('returns numbers >= 10 unchanged', () => {
    expect(utils.formatIndex(10)).toBe(10);
    expect(utils.formatIndex(99)).toBe(99);
    expect(utils.formatIndex(100)).toBe(100);
  });
});

describe('detectIE', () => {
  it('detects MSIE 10', () => {
    expect(utils.detectIE('mozilla/5.0 (compatible; msie 10.0; windows nt 6.1)')).toBe(10);
  });

  it('detects MSIE 9', () => {
    expect(utils.detectIE('mozilla/5.0 (compatible; msie 9.0; windows nt 6.1)')).toBe(9);
  });

  it('detects IE 11 via Trident token', () => {
    expect(utils.detectIE('mozilla/5.0 (windows nt 6.3; trident/7.0; rv:11.0) like gecko')).toBe(11);
  });

  it('detects Edge (legacy) as version 12', () => {
    expect(utils.detectIE('mozilla/5.0 (windows nt 10.0) applewebkit/537.36 (khtml, like gecko) chrome/42.0.2311.135 safari/537.36 edge/12.10240')).toBe(12);
  });

  it('returns false for Chrome', () => {
    expect(utils.detectIE('mozilla/5.0 (x11; linux x86_64) applewebkit/537.36 (khtml, like gecko) chrome/120.0.0.0 safari/537.36')).toBe(false);
  });

  it('returns false for Firefox', () => {
    expect(utils.detectIE('mozilla/5.0 (x11; ubuntu; linux x86_64; rv:121.0) gecko/20100101 firefox/121.0')).toBe(false);
  });

  it('handles already-lowercased input', () => {
    expect(utils.detectIE('msie 8.0')).toBe(8);
  });

  it('handles mixed-case input', () => {
    expect(utils.detectIE('MSIE 10.0')).toBe(10);
  });
});

describe('isTransitionLink', () => {
  it('returns true for relative paths', () => {
    expect(utils.isTransitionLink('about.html')).toBe(true);
    expect(utils.isTransitionLink('/pages/contact')).toBe(true);
  });

  it('returns false for hash links', () => {
    expect(utils.isTransitionLink('#section1')).toBe(false);
    expect(utils.isTransitionLink('page.html#anchor')).toBe(false);
  });

  it('returns false for tel: links', () => {
    expect(utils.isTransitionLink('tel:+5511999999999')).toBe(false);
  });

  it('returns false for callto: links', () => {
    expect(utils.isTransitionLink('callto:+5511999999999')).toBe(false);
  });

  it('returns false for mailto: links', () => {
    expect(utils.isTransitionLink('mailto:user@example.com')).toBe(false);
  });

  it('returns false for external URLs with ://', () => {
    expect(utils.isTransitionLink('https://example.com')).toBe(false);
    expect(utils.isTransitionLink('http://example.com')).toBe(false);
    expect(utils.isTransitionLink('ftp://files.example.com')).toBe(false);
  });

  it('returns true for simple filenames', () => {
    expect(utils.isTransitionLink('index.html')).toBe(true);
    expect(utils.isTransitionLink('typography.html')).toBe(true);
  });
});

describe('isValidPhoneNumber', () => {
  it('accepts empty string', () => {
    expect(utils.isValidPhoneNumber('')).toBe(true);
  });

  it('accepts valid phone numbers', () => {
    expect(utils.isValidPhoneNumber('+5511999999999')).toBe(true);
    expect(utils.isValidPhoneNumber('(11) 99999-9999')).toBe(true);
    expect(utils.isValidPhoneNumber('+1 (555) 123-4567')).toBe(true);
    expect(utils.isValidPhoneNumber('12345')).toBe(true);
    expect(utils.isValidPhoneNumber('11 99999-9999')).toBe(true);
  });

  it('rejects strings that are too short', () => {
    expect(utils.isValidPhoneNumber('123')).toBe(false);
    expect(utils.isValidPhoneNumber('12')).toBe(false);
  });

  it('rejects strings with invalid characters', () => {
    expect(utils.isValidPhoneNumber('abc12345')).toBe(false);
    expect(utils.isValidPhoneNumber('phone: 12345')).toBe(false);
  });
});

describe('isScrolledIntoView', () => {
  function mockElem(top, height) {
    return {
      offset: () => ({ top }),
      outerHeight: () => height,
    };
  }

  it('returns true when element is fully in viewport', () => {
    expect(utils.isScrolledIntoView(mockElem(100, 50), 0, 500)).toBe(true);
  });

  it('returns true when element is partially visible at bottom', () => {
    expect(utils.isScrolledIntoView(mockElem(480, 50), 0, 500)).toBe(true);
  });

  it('returns false when element is entirely below viewport', () => {
    expect(utils.isScrolledIntoView(mockElem(600, 50), 0, 500)).toBe(false);
  });

  it('returns false when element is entirely above viewport', () => {
    expect(utils.isScrolledIntoView(mockElem(0, 50), 200, 100)).toBe(false);
  });

  it('returns true when element is at the exact viewport top edge', () => {
    expect(utils.isScrolledIntoView(mockElem(200, 50), 200, 300)).toBe(true);
  });

  it('returns true when element bottom touches viewport top', () => {
    expect(utils.isScrolledIntoView(mockElem(150, 50), 200, 300)).toBe(true);
  });

  it('returns false when element ends just before viewport starts', () => {
    expect(utils.isScrolledIntoView(mockElem(100, 50), 200, 300)).toBe(false);
  });
});

describe('parseDimension', () => {
  it('returns undefined for falsy input', () => {
    expect(utils.parseDimension(null, 1024, 768, 500)).toBeUndefined();
    expect(utils.parseDimension('', 1024, 768, 500)).toBeUndefined();
    expect(utils.parseDimension(undefined, 1024, 768, 500)).toBeUndefined();
  });

  it('parses px values', () => {
    expect(utils.parseDimension('500px', 1024, 768, 500)).toBe(500);
    expect(utils.parseDimension('0px', 1024, 768, 500)).toBe(0);
    expect(utils.parseDimension('123.5px', 1024, 768, 500)).toBe(123.5);
  });

  it('parses vh values', () => {
    expect(utils.parseDimension('50vh', 1024, 768, 500)).toBe(384);
    expect(utils.parseDimension('100vh', 1024, 768, 500)).toBe(768);
  });

  it('parses vw values', () => {
    expect(utils.parseDimension('50vw', 1024, 768, 500)).toBe(512);
    expect(utils.parseDimension('100vw', 1024, 768, 500)).toBe(1024);
  });

  it('parses percentage values', () => {
    expect(utils.parseDimension('50%', 1024, 768, 500)).toBe(250);
    expect(utils.parseDimension('100%', 1024, 768, 200)).toBe(200);
  });

  it('returns undefined for values without a recognized unit', () => {
    expect(utils.parseDimension('500', 1024, 768, 500)).toBeUndefined();
    expect(utils.parseDimension('500em', 1024, 768, 500)).toBeUndefined();
  });
});

describe('isMacOS', () => {
  it('returns true for MacIntel', () => {
    expect(utils.isMacOS('MacIntel')).toBe(true);
  });

  it('returns true for MacPPC', () => {
    expect(utils.isMacOS('MacPPC')).toBe(true);
  });

  it('returns false for Win32', () => {
    expect(utils.isMacOS('Win32')).toBe(false);
  });

  it('returns false for Linux x86_64', () => {
    expect(utils.isMacOS('Linux x86_64')).toBe(false);
  });
});

describe('isMobileDevice', () => {
  it('detects Android', () => {
    expect(utils.isMobileDevice('Mozilla/5.0 (Linux; Android 10)')).toBe(true);
  });

  it('detects iPhone', () => {
    expect(utils.isMobileDevice('Mozilla/5.0 (iPhone; CPU iPhone OS 14_0)')).toBe(true);
  });

  it('detects iPad', () => {
    expect(utils.isMobileDevice('Mozilla/5.0 (iPad; CPU OS 14_0)')).toBe(true);
  });

  it('detects BlackBerry', () => {
    expect(utils.isMobileDevice('Mozilla/5.0 (BlackBerry; U; BlackBerry 9900)')).toBe(true);
  });

  it('detects Opera Mini', () => {
    expect(utils.isMobileDevice('Opera/9.80 (J2ME/MIDP; Opera Mini/5.0)')).toBe(true);
  });

  it('returns false for desktop Chrome', () => {
    expect(utils.isMobileDevice('Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120.0')).toBe(false);
  });

  it('returns false for desktop Firefox', () => {
    expect(utils.isMobileDevice('Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:121.0) Gecko/20100101 Firefox/121.0')).toBe(false);
  });
});

describe('mailFormMessages', () => {
  it('has all expected message codes', () => {
    expect(utils.mailFormMessages).toHaveProperty('MF000');
    expect(utils.mailFormMessages).toHaveProperty('MF001');
    expect(utils.mailFormMessages).toHaveProperty('MF002');
    expect(utils.mailFormMessages).toHaveProperty('MF003');
    expect(utils.mailFormMessages).toHaveProperty('MF004');
    expect(utils.mailFormMessages).toHaveProperty('MF254');
    expect(utils.mailFormMessages).toHaveProperty('MF255');
  });

  it('MF000 is the success message', () => {
    expect(utils.mailFormMessages['MF000']).toBe('Successfully sent!');
  });
});

describe('getMailFormMessage', () => {
  it('returns correct message for valid 5-char codes', () => {
    expect(utils.getMailFormMessage('MF000')).toBe('Successfully sent!');
    expect(utils.getMailFormMessage('MF001')).toBe('Recipients are not set!');
    expect(utils.getMailFormMessage('MF254')).toBe('Something went wrong with PHPMailer!');
  });

  it('falls back to MF255 for codes not exactly 5 characters', () => {
    expect(utils.getMailFormMessage('MF')).toBe('Aw, snap! Something went wrong.');
    expect(utils.getMailFormMessage('TOOLONG')).toBe('Aw, snap! Something went wrong.');
    expect(utils.getMailFormMessage('')).toBe('Aw, snap! Something went wrong.');
  });

  it('falls back to MF255 for unknown 5-char codes', () => {
    expect(utils.getMailFormMessage('MF999')).toBe('Aw, snap! Something went wrong.');
  });
});

describe('getTooltipPlacement', () => {
  it('returns "bottom" when window width < 576', () => {
    expect(utils.getTooltipPlacement('top', 320)).toBe('bottom');
    expect(utils.getTooltipPlacement('left', 575)).toBe('bottom');
  });

  it('returns the given placement when width >= 576', () => {
    expect(utils.getTooltipPlacement('top', 576)).toBe('top');
    expect(utils.getTooltipPlacement('left', 1024)).toBe('left');
    expect(utils.getTooltipPlacement('right', 768)).toBe('right');
  });
});

describe('getIEClasses', () => {
  it('returns ["ie-edge"] for version 12', () => {
    expect(utils.getIEClasses(12)).toEqual(['ie-edge']);
  });

  it('returns ["ie-11"] for version 11', () => {
    expect(utils.getIEClasses(11)).toEqual(['ie-11']);
  });

  it('returns IE 10 class set for version 10', () => {
    expect(utils.getIEClasses(10)).toEqual(['ie-10']);
  });

  it('returns both lt-ie-10 and ie-10 for version 9', () => {
    expect(utils.getIEClasses(9)).toEqual(['lt-ie-10', 'ie-10']);
  });

  it('returns empty array for false', () => {
    expect(utils.getIEClasses(false)).toEqual([]);
  });
});

describe('parseCoordinates', () => {
  it('parses valid JSON with lat and lng', () => {
    expect(utils.parseCoordinates('{"lat":10.5,"lng":-20.3}')).toEqual({ lat: 10.5, lng: -20.3 });
  });

  it('returns null for invalid JSON', () => {
    expect(utils.parseCoordinates('not json')).toBeNull();
    expect(utils.parseCoordinates('{bad}')).toBeNull();
  });

  it('returns null for JSON without lat/lng numbers', () => {
    expect(utils.parseCoordinates('{"lat":"string","lng":20}')).toBeNull();
    expect(utils.parseCoordinates('{"foo":1}')).toBeNull();
  });

  it('handles zero coordinates', () => {
    expect(utils.parseCoordinates('{"lat":0,"lng":0}')).toEqual({ lat: 0, lng: 0 });
  });
});

describe('buildOwlResponsiveConfig', () => {
  it('builds config with items from data attributes', () => {
    var attrs = {
      'data-items': '3',
      'data-sm-items': '2',
      'data-md-items': '4',
    };
    var getter = function (name) { return attrs[name] || null; };
    var config = utils.buildOwlResponsiveConfig(getter);

    expect(config[0]).toBeDefined();
    expect(config[576]).toBeDefined();
    expect(config[768]).toBeDefined();
    expect(config[992]).toBeDefined();
    expect(config[1200]).toBeDefined();
    expect(config[1600]).toBeDefined();
  });

  it('leaves items undefined when no data attrs provided', () => {
    var getter = function () { return null; };
    var config = utils.buildOwlResponsiveConfig(getter);

    // The k=-1 fallback is unreachable (aliaces[-1] is undefined),
    // so items stays undefined when no attrs match
    expect(config[0].items).toBeUndefined();
  });

  it('leaves margin undefined when no margin attrs provided', () => {
    var getter = function () { return null; };
    var config = utils.buildOwlResponsiveConfig(getter);

    expect(config[0].margin).toBeUndefined();
  });

  it('leaves stagePadding undefined when no stagePadding attrs provided', () => {
    var getter = function () { return null; };
    var config = utils.buildOwlResponsiveConfig(getter);

    expect(config[0].stagePadding).toBeUndefined();
  });

  it('cascades values from lower breakpoints to higher ones', () => {
    var attrs = { 'data-items': '2' };
    var getter = function (name) { return attrs[name] || null; };
    var config = utils.buildOwlResponsiveConfig(getter);

    // data-items (base) should cascade to all breakpoints
    expect(config[0].items).toBe(2);
    expect(config[576].items).toBe(2);
    expect(config[768].items).toBe(2);
  });

  it('picks up specific breakpoint values', () => {
    var attrs = {
      'data-lg-items': '5',
      'data-lg-margin': '10',
    };
    var getter = function (name) { return attrs[name] || null; };
    var config = utils.buildOwlResponsiveConfig(getter);

    // The lg breakpoint (992) should pick up items=5
    expect(config[992].items).toBe(5);
    expect(config[992].margin).toBe(10);
  });
});
