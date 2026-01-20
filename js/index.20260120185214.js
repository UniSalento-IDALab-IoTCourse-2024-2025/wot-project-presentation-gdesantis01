(function(d){var h=[];d.loadImages=function(a,e){"string"==typeof a&&(a=[a]);for(var f=a.length,g=0,b=0;b<f;b++){var c=document.createElement("img");c.onload=function(){g++;g==f&&d.isFunction(e)&&e()};c.src=a[b];h.push(c)}}})(window.jQuery);
$.fn.hasAttr = function(name) { var attr = $(this).attr(name); return typeof attr !== typeof undefined && attr !== false; };

function em1(){var c="hbcsjfmf/eftboujt3Atuvefouj/vojtbmfoup/ju";var addr="mailto:";for(var i=0;i<c.length;i++)addr+=String.fromCharCode(c.charCodeAt(i)-1);window.location.href=addr;}
function em2(){var c="dsjtujbo/spmmpAtuvefouj/vojtbmfoup/ju";var addr="mailto:";for(var i=0;i<c.length;i++)addr+=String.fromCharCode(c.charCodeAt(i)-1);window.location.href=addr;}
function em3(){var c="jebmbcAvojtbmfoup/ju";var addr="mailto:";for(var i=0;i<c.length;i++)addr+=String.fromCharCode(c.charCodeAt(i)-1);window.location.href=addr;}

$(document).ready(function() {
r=function(){dpi=window.devicePixelRatio;$('.js').attr('src', (dpi>1) ? 'images/logo-wd-nilm-404.png' : 'images/logo-wd-nilm-202.png');
var a='data-src'; if($('.js-2 .slide0').hasAttr('src')) { a='src'; } $('.js-2 .slide0').attr(a, (dpi>1) ? 'images/img1-1920-1.jpg' : 'images/img1-960-1.jpg');
var a='data-src'; if($('.js-2 .slide1').hasAttr('src')) { a='src'; } $('.js-2 .slide1').attr(a, (dpi>1) ? 'images/img2-1920-1.jpg' : 'images/img2-960-1.jpg');
var a='data-src'; if($('.js-2 .slide2').hasAttr('src')) { a='src'; } $('.js-2 .slide2').attr(a, (dpi>1) ? 'images/img3-1920-1.png' : 'images/img3-960-1.png');
$('.js-3').attr('src', (dpi>1) ? 'images/8849preview-180.png' : 'images/8849preview-90.png');
$('.js-4').attr('src', (dpi>1) ? 'images/immagine-incollata-510.png' : 'images/immagine-incollata-255.png');};
if(!window.HTMLPictureElement){r();}
(function(){$('a[href^="#"]:not(.allowConsent,.noConsent,.denyConsent,.removeConsent)').each(function(){$(this).click(function(){var t=this.hash.length>1?$('[name="'+this.hash.slice(1)+'"]').offset().top:0;return $("html, body").animate({scrollTop:t},400),!1})})})();
$('.js-2 .slider').slick({lazyLoad: 'ondemand',slidesToShow: 1,slidesToScroll: 1,fade: true,slide: 'div',cssEase: 'linear',speed: 300,dots: true,arrows: false,infinite: true,autoplay: true,pauseOnHover: true,autoplaySpeed: 5100});
});