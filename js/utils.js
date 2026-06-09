/**
 * Utility functions extracted from script.js for testability.
 * These are used by the main script and can be independently unit-tested.
 */

(function (root, factory) {
	if (typeof module !== 'undefined' && module.exports) {
		module.exports = factory();
	} else {
		root.PortalUtils = factory();
	}
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
	'use strict';

	/**
	 * Pad a numeric index with a leading zero if < 10.
	 * @param {number} index
	 * @return {string|number}
	 */
	function formatIndex(index) {
		return index < 10 ? '0' + index : index;
	}

	/**
	 * Detect Internet Explorer version from a userAgent string.
	 * Returns the IE version number (10, 11, 12 for Edge) or false.
	 * @param {string} userAgent - lowercased user agent string
	 * @return {number|false}
	 */
	function detectIE(userAgent) {
		var ua = userAgent.toLowerCase();
		if (ua.indexOf("msie") !== -1) {
			return parseInt(ua.split("msie")[1], 10);
		}
		if (ua.indexOf("trident") !== -1) {
			return 11;
		}
		if (ua.indexOf("edge") !== -1) {
			return 12;
		}
		return false;
	}

	/**
	 * Check if a link should trigger a page transition.
	 * Returns true when the link is an internal navigation link.
	 * @param {string} link - href value
	 * @return {boolean}
	 */
	function isTransitionLink(link) {
		return !/(\#|callto:|tel:|mailto:|:\/\/)/.test(link);
	}

	/**
	 * Validate a phone number string.
	 * Allows optional leading +digit, then 5+ chars of digits/hyphens/parens/spaces.
	 * @param {string} value
	 * @return {boolean}
	 */
	function isValidPhoneNumber(value) {
		if (value === '') return true;
		return /^(\+\d)?[0-9\-\(\) ]{5,}$/i.test(value);
	}

	/**
	 * Check whether an element is scrolled into the viewport.
	 * @param {object} elem - object with offset(), outerHeight() methods
	 * @param {number} scrollTop - current scroll position
	 * @param {number} windowHeight - viewport height
	 * @return {boolean}
	 */
	function isScrolledIntoView(elem, scrollTop, windowHeight) {
		var top = elem.offset().top;
		var height = elem.outerHeight();
		return top + height >= scrollTop && top <= scrollTop + windowHeight;
	}

	/**
	 * Parse a dimension value string (e.g. "500px", "50vh", "100%", "80vw")
	 * and return the computed pixel value.
	 * @param {string} val - the dimension string
	 * @param {number} windowWidth
	 * @param {number} windowHeight
	 * @param {number} objectWidth
	 * @return {number|undefined}
	 */
	function parseDimension(val, windowWidth, windowHeight, objectWidth) {
		if (!val) return undefined;

		var dim = val.match(/(px)|(%)|(vh)|(vw)$/i);
		if (!dim || !dim.length) return undefined;

		switch (dim[0]) {
			case "px":
				return parseFloat(val);
			case "vh":
				return windowHeight * (parseFloat(val) / 100);
			case "vw":
				return windowWidth * (parseFloat(val) / 100);
			case "%":
				return objectWidth * (parseFloat(val) / 100);
			default:
				return undefined;
		}
	}

	/**
	 * Detect if a platform string indicates Mac OS.
	 * @param {string} platform - navigator.platform value
	 * @return {boolean}
	 */
	function isMacOS(platform) {
		return /(Mac)/i.test(platform);
	}

	/**
	 * Detect if a userAgent string indicates a mobile device.
	 * @param {string} userAgent
	 * @return {boolean}
	 */
	function isMobileDevice(userAgent) {
		return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);
	}

	/**
	 * Mail form response messages lookup.
	 * @type {Object.<string, string>}
	 */
	var mailFormMessages = {
		'MF000': 'Successfully sent!',
		'MF001': 'Recipients are not set!',
		'MF002': 'Form will not work locally!',
		'MF003': 'Please, define email field in your form!',
		'MF004': 'Please, define type of your form!',
		'MF254': 'Something went wrong with PHPMailer!',
		'MF255': 'Aw, snap! Something went wrong.'
	};

	/**
	 * Get the mail form message for a given result code.
	 * Falls back to MF255 if the code is not exactly 5 characters.
	 * @param {string} resultCode
	 * @return {string}
	 */
	function getMailFormMessage(resultCode) {
		var code = resultCode.length === 5 ? resultCode : 'MF255';
		return mailFormMessages[code] || mailFormMessages['MF255'];
	}

	/**
	 * Build responsive breakpoint config for owl carousel from data attributes.
	 * @param {function} attrGetter - function(name) returning the attr value
	 * @return {object} responsive config keyed by breakpoint
	 */
	function buildOwlResponsiveConfig(attrGetter) {
		var aliaces = ["-", "-sm-", "-md-", "-lg-", "-xl-", "-xxl-"];
		var values = [0, 576, 768, 992, 1200, 1600];
		var responsive = {};

		for (var j = 0; j < values.length; j++) {
			responsive[values[j]] = {};
			for (var k = j; k >= -1; k--) {
				if (!responsive[values[j]]["items"] && attrGetter("data" + aliaces[k] + "items")) {
					responsive[values[j]]["items"] = k < 0 ? 1 : parseInt(attrGetter("data" + aliaces[k] + "items"), 10);
				}
				if (!responsive[values[j]]["stagePadding"] && responsive[values[j]]["stagePadding"] !== 0 && attrGetter("data" + aliaces[k] + "stage-padding")) {
					responsive[values[j]]["stagePadding"] = k < 0 ? 0 : parseInt(attrGetter("data" + aliaces[k] + "stage-padding"), 10);
				}
				if (!responsive[values[j]]["margin"] && responsive[values[j]]["margin"] !== 0 && attrGetter("data" + aliaces[k] + "margin")) {
					responsive[values[j]]["margin"] = k < 0 ? 30 : parseInt(attrGetter("data" + aliaces[k] + "margin"), 10);
				}
			}
		}

		return responsive;
	}

	/**
	 * Determine the effective tooltip placement based on window width.
	 * On small screens (<576px) returns 'bottom'; otherwise returns the given placement.
	 * @param {string} placement - desired placement
	 * @param {number} windowWidth - current window inner width
	 * @return {string}
	 */
	function getTooltipPlacement(placement, windowWidth) {
		return windowWidth < 576 ? 'bottom' : placement;
	}

	/**
	 * Build IE-specific CSS classes based on the detected IE version.
	 * @param {number|false} ieVersion
	 * @return {string[]} array of class names to add
	 */
	function getIEClasses(ieVersion) {
		var classes = [];
		if (ieVersion === 12) classes.push("ie-edge");
		if (ieVersion === 11) classes.push("ie-11");
		if (ieVersion && ieVersion < 10) classes.push("lt-ie-10");
		if (ieVersion && ieVersion < 11) classes.push("ie-10");
		return classes;
	}

	/**
	 * Parse a JSON coordinate string into {lat, lng} or return null.
	 * @param {string} str - JSON string like '{"lat":10,"lng":20}'
	 * @return {object|null}
	 */
	function parseCoordinates(str) {
		try {
			var coords = JSON.parse(str);
			if (typeof coords.lat === 'number' && typeof coords.lng === 'number') {
				return coords;
			}
			return null;
		} catch (e) {
			return null;
		}
	}

	return {
		formatIndex: formatIndex,
		detectIE: detectIE,
		isTransitionLink: isTransitionLink,
		isValidPhoneNumber: isValidPhoneNumber,
		isScrolledIntoView: isScrolledIntoView,
		parseDimension: parseDimension,
		isMacOS: isMacOS,
		isMobileDevice: isMobileDevice,
		mailFormMessages: mailFormMessages,
		getMailFormMessage: getMailFormMessage,
		buildOwlResponsiveConfig: buildOwlResponsiveConfig,
		getTooltipPlacement: getTooltipPlacement,
		getIEClasses: getIEClasses,
		parseCoordinates: parseCoordinates
	};
}));
