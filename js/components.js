/**
 * Shared site components for Batista Livre Acesso portal.
 * Eliminates duplicated header, footer, and preloader markup across pages.
 */
var SiteComponents = (function () {
  "use strict";

  var NAV_ITEMS = [
    { label: "Home", href: "index.html", id: "home" },
    { label: "A Igreja", href: "about.html", id: "about" },
    { label: "Ministérios", href: "typography.html", id: "ministerios" },
    { label: "Contato", href: "contact-us.html", id: "contato" }
  ];

  function buildNav(activePage) {
    var html = '<ul class="rd-navbar-nav">';
    for (var i = 0; i < NAV_ITEMS.length; i++) {
      var item = NAV_ITEMS[i];
      var activeClass = item.id === activePage ? " active" : "";
      html += '<li class="rd-nav-item' + activeClass + '">';
      html += '<a class="rd-nav-link" href="' + item.href + '">' + item.label + "</a>";
      html += "</li>";
    }
    html += "</ul>";
    return html;
  }

  function getPreloader() {
    return (
      '<div class="preloader">' +
        '<div class="preloader-body">' +
          '<div class="cssload-container">' +
            '<div class="cssload-speeding-wheel"></div>' +
          "</div>" +
          "<p>Loading...</p>" +
        "</div>" +
      "</div>"
    );
  }

  function getHeader(activePage) {
    return (
      '<header class="section page-header">' +
        '<div class="rd-navbar-wrap">' +
          '<nav class="rd-navbar rd-navbar-corporate"' +
            ' data-layout="rd-navbar-fixed"' +
            ' data-sm-layout="rd-navbar-fixed"' +
            ' data-md-layout="rd-navbar-fixed"' +
            ' data-md-device-layout="rd-navbar-fixed"' +
            ' data-lg-layout="rd-navbar-static"' +
            ' data-lg-device-layout="rd-navbar-fixed"' +
            ' data-xl-layout="rd-navbar-static"' +
            ' data-xl-device-layout="rd-navbar-static"' +
            ' data-xxl-layout="rd-navbar-static"' +
            ' data-xxl-device-layout="rd-navbar-static"' +
            ' data-lg-stick-up-offset="46px"' +
            ' data-xl-stick-up-offset="46px"' +
            ' data-xxl-stick-up-offset="106px"' +
            ' data-lg-stick-up="true"' +
            ' data-xl-stick-up="true"' +
            ' data-xxl-stick-up="true">' +
            '<div class="rd-navbar-collapse-toggle rd-navbar-fixed-element-1" data-rd-navbar-toggle=".rd-navbar-collapse"><span></span></div>' +
            '<div class="rd-navbar-aside-outer">' +
              '<div class="rd-navbar-aside">' +
                '<div class="rd-navbar-panel">' +
                  '<button class="rd-navbar-toggle" data-rd-navbar-toggle=".rd-navbar-nav-wrap"><span></span></button>' +
                  '<div class="rd-navbar-brand">' +
                    '<a class="brand" href="index.html"><img src="images/logo-default-450x37.png" alt="" width="225" height="18"/></a>' +
                  "</div>" +
                "</div>" +
                '<div class="rd-navbar-aside-right rd-navbar-collapse">' +
                  '<ul class="rd-navbar-corporate-contacts">' +
                    "<li>" +
                      '<div class="unit unit-spacing-xs">' +
                        '<div class="unit-left"><img src="./images/pix-igreja.png" /></div>' +
                        '<div class="unit-body"><a class="link-phone" href="tel:#" style="color: #fff;">PIX 118730340001-07 </a></div>' +
                      "</div>" +
                    "</li>" +
                  "</ul>" +
                  '<a class="button button-md button-default-outline-2 button-ujarak" href="#" style="color: #fff;">Seja um ofertante.</a>' +
                "</div>" +
              "</div>" +
            "</div>" +
            '<div class="rd-navbar-main-outer">' +
              '<div class="rd-navbar-main">' +
                '<div class="rd-navbar-nav-wrap">' +
                  '<ul class="list-inline list-inline-md rd-navbar-corporate-list-social">' +
                    '<li><a class="icon fa fa-facebook" href="https://www.facebook.com/iblivreacesso" target="_blank"></a></li>' +
                    '<li><a class="icon fa fa-twitter" href="https://twitter.com/iblivreacesso" target="_blank"></a></li>' +
                    '<li><a class="icon fa fa-youtube-play" href="https://www.youtube.com/Batistalivreacesso" target="_blank"></a></li>' +
                    '<li><a class="icon fa fa-instagram" href="https://www.instagram.com/batistalivreacesso/" target="_blank"></a></li>' +
                  "</ul>" +
                  buildNav(activePage) +
                "</div>" +
              "</div>" +
            "</div>" +
          "</nav>" +
        "</div>" +
      "</header>"
    );
  }

  function buildContactColumn(title, phone, email, address, animationClass) {
    animationClass = animationClass || "slideInRight";
    return (
      '<div class="col-sm-6 col-md-12 col-lg-3 col-xl-4">' +
        '<div class="oh-desktop">' +
          '<div class="wow ' + animationClass + '" data-wow-delay="0s">' +
            '<h6 class="text-spacing-100 text-uppercase">' + title + "</h6>" +
            '<ul class="footer-contacts d-inline-block d-sm-block">' +
              "<li>" +
                '<div class="unit">' +
                  '<div class="unit-left"><span class="icon fa fa-phone"></span></div>' +
                  '<div class="unit-body"><a class="link-phone" href="tel:#">' + phone + "</a></div>" +
                "</div>" +
              "</li>" +
              "<li>" +
                '<div class="unit">' +
                  '<div class="unit-left"><span class="icon fa fa-envelope"></span></div>' +
                  '<div class="unit-body"><a class="link-aemail" href="mailto:#">' + email + "</a></div>" +
                "</div>" +
              "</li>" +
              "<li>" +
                '<div class="unit">' +
                  '<div class="unit-left"><span class="icon fa fa-location-arrow"></span></div>' +
                  '<div class="unit-body"><a class="link-location" href="#">' + address + "</a></div>" +
                "</div>" +
              "</li>" +
            "</ul>" +
          "</div>" +
        "</div>" +
      "</div>"
    );
  }

  function getFooter() {
    return (
      '<footer class="section footer-corporate context-dark">' +
        '<div class="footer-corporate-inset">' +
          '<div class="container">' +
            '<div class="row row-40 justify-content-lg-between">' +
              buildContactColumn(
                "Contato Ceilândia",
                "+55 (61) 3046-5099",
                "info@batistalivreacesso.com.br",
                "QNM 6 CONJUNTO O LOTES 26 - Ceilândia, Brasília - DF"
              ) +
              buildContactColumn(
                "Contato Expansão Setor O",
                "+55 (61) 3046-5099",
                "info@batistalivreacessoexp.com.br",
                "QNO 19 CONJUNTO E LOTES 15 - Ceilândia, Expansão Setor O - DF"
              ) +
              buildContactColumn(
                "Contato Vicente Pires",
                "+55 (61) 3046-5099",
                "info@batistalivreacessovp.com.br",
                "Rua 05 Chácara 115 lote 18 - Vicente Pires"
              ) +
              buildContactColumn(
                "Contato IRLANDA",
                "+353 83 065 9688",
                "info@batistalivreacessoirl.com.br",
                "Unit 2, Waterford Business Park, Cork Rd, Ballynaneashagh, Waterford, X91 HC2V, Ireland"
              ) +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="footer-corporate-bottom-panel">' +
          '<div class="container">' +
            '<div class="row justfy-content-xl-space-berween row-10 align-items-md-center2">' +
              '<div class="col-sm-6 col-md-4 text-sm-right text-md-center">' +
                "<div>" +
                  '<ul class="list-inline list-inline-sm footer-social-list-2">' +
                    '<li><a class="icon fa fa-facebook" href="https://www.facebook.com/iblivreacesso"></a></li>' +
                    '<li><a class="icon fa fa-twitter" href="https://twitter.com/iblivreacesso"></a></li>' +
                    '<li><a class="icon fa fa-google-plus" href="https://www.youtube.com/Batistalivreacesso"></a></li>' +
                    '<li><a class="icon fa fa-instagram" href="https://www.instagram.com/batistalivreacesso/"></a></li>' +
                  "</ul>" +
                "</div>" +
              "</div>" +
              '<div class="col-sm-6 col-md-4 order-sm-first">' +
                '<p class="rights"><span>&copy;&nbsp;</span><span class="copyright-year"></span><span>&nbsp;</span> All Rights Reserved.</p>' +
              "</div>" +
              '<div class="col-sm-6 col-md-4 text-md-right">' +
                '<p class="rights"><a href="#">Privacy Policy</a></p>' +
              "</div>" +
            "</div>" +
          "</div>" +
        "</div>" +
      "</footer>"
    );
  }

  function getHeadMeta(title) {
    return (
      "<title>" + title + "</title>" +
      '<meta name="format-detection" content="telephone=no" />' +
      '<meta name="viewport" content="width=device-width, height=device-height, initial-scale=1.0, maximum-scale=1.0, user-scalable=0" />' +
      '<meta http-equiv="X-UA-Compatible" content="IE=edge" />' +
      '<meta charset="utf-8" />' +
      '<link rel="icon" href="images/favicon.png" type="image/png" />' +
      '<link rel="stylesheet" type="text/css" href="//fonts.googleapis.com/css?family=Montserrat:400,500,600,700%7CPoppins:400%7CTeko:300,400" />' +
      '<link rel="stylesheet" href="css/bootstrap.css" />' +
      '<link rel="stylesheet" href="css/fonts.css" />' +
      '<link rel="stylesheet" href="css/style.css" />'
    );
  }

  function init() {
    var elements = document.querySelectorAll("[data-include]");
    for (var i = 0; i < elements.length; i++) {
      var el = elements[i];
      var component = el.getAttribute("data-include");
      var html = "";

      switch (component) {
        case "preloader":
          html = getPreloader();
          break;
        case "header":
          html = getHeader(el.getAttribute("data-active") || "home");
          break;
        case "footer":
          html = getFooter();
          break;
      }

      if (html) {
        el.outerHTML = html;
      }
    }
  }

  init();

  return {
    getPreloader: getPreloader,
    getHeader: getHeader,
    getFooter: getFooter,
    getHeadMeta: getHeadMeta,
    init: init
  };
})();
