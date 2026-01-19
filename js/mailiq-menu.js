/**
 * Plugin Name: Меню для продажников
 * Description: Модуль отвечающий за работу меню на продажниках
 * Version: 1.0
 * Author: Сурков Владимир
 */

(function ($, undefined) {
  var settings = {},
    module_id = "mailiq-menu";

  var methods = {
    /**
     * @method init Инициализация скрипта
     * @param object options Опции для инициализации
     */
    init: function (options) {
      // Настройки по умолчанию
      let defaults = {
        id: ".main-navigation",
        style: {
          padding: "0 10px",
          fontSize: "18px",
          fontColor: "#000",
          hoverColor: "#000",
          activeColor: "#000",
          burgerColor: "#000",
        },
        dataOffset: "0",
        debug: false,
      };
      // Объединяем с настройками переданными параметрами в модуль
      settings = $.extend(true, defaults, options);

      // В случае дебага выводит в лог все параметры
      methods.debug("options", options);
      methods.debug("settings", settings);

      // Добавляем стили модуля
      $("head").append(methods.getStyles());

      methods.triggers();
    },

    /**
     * @method destroy Удаляет скрипт из работы страницы
     */
    destroy: function () {
      return this.each(function () {
        var $this = $(this);
      });
    },

    /**
     * @method debug Выводит отладочную информацию в консоль браузера
     * @param string key Строчное обозначение данных
     * @param object data Данные в виде объекта
     */
    debug: function (key = "key", data = {}) {
      if (settings.debug) console.log(key, data);
    },

    /**
     * @method triggers Тригеры работы с меню
     */
    triggers: function () {
      if ($(window).width() < 992) {
        $(`${settings.id}__container`).after('<div class="' + settings.id.substr(1) + '__drawer d-none"></div>');
        // Мобильная версия меню
        $(`${settings.id}__mobile-menu-btn`).click(function(){
          // При клике по кнопке мобильного меню
          if ($(`${settings.id}__container`).hasClass('show')) {
            $(`${settings.id}__container`).removeClass("show");
            $(`${settings.id}__drawer`).removeClass("d-block");
            $(`${settings.id}__mobile-menu-icon-close`).html('&#x2630;');
          }
          else {
            $(`${settings.id}__container`).addClass("show");       
            $(`${settings.id}__drawer`).addClass("d-block");
            $(`${settings.id}__mobile-menu-icon-close`).text('✕');
          }
        });

        $(`${settings.id}__drawer`).click(function(){
          $(`${settings.id}__container`).removeClass("show");
          $(`${settings.id}__drawer`).removeClass("d-block");
          $(`${settings.id}__mobile-menu-icon-close`).html('&#x2630;');
        });

        $(`${settings.id}__list-nav-link`).click(function(){
          $(`${settings.id}__container`).removeClass("show");
          $(`${settings.id}__drawer`).removeClass("d-block");
          $(`${settings.id}__mobile-menu-icon-close`).html('&#x2630;');
        });
      }
      else {
        // Десктопная версия меню
        $(window).on("scroll", function () {
          // При скролле показываем или скрываем меню
          if ($(window).scrollTop() > $("#show-menu").offset().top - 100) {
            $(settings.id).addClass("active");
          } else {
            $(settings.id).removeClass("active");
          }
        });
      }

      // Отслеживает область видимости блоков и подсвечивает пункту меню с использованием bootastrap
      if($.fn.tooltip && $.fn.tooltip.Constructor.VERSION) {
        $("body")
          .attr({
            "data-spy": "scroll",
            "data-target": `${settings.id}`,
            "data-offset": `${settings.dataOffset}`,
          })
          .css({
            position: "relative",
          });
      }
    },
    /**
     * @method getStyles Добавляет стили на страницу
     * @param string type Тип модуля для которого нужно добавить стили
     */
    getStyles: function () {
      return `
        <style>
        ${settings.id}__container {
          font-size: ${settings.style.fontSize};
        }
        ${settings.id}__list li {
          padding: ${settings.style.padding};
        }
        
        ${settings.id}__list-nav-link {
          color: ${settings.style.fontColor};
        }
        ${settings.id}__phone-block a {
          color: ${settings.style.fontColor};
        }

        ${settings.id}__list-nav-link:hover {
          color: ${settings.style.hoverColor};
        } 
        ${settings.id}__phone-block a:hover {
          color: ${settings.style.hoverColor};
        }

        ${settings.id}__list-nav-li.active {
          border-color: ${settings.style.activeColor};
        }
        ${settings.id}__mobile-menu-btn {
          background-color: ${settings.style.burgerColor};
        }
        </style>
      `;
    },
  };

  $.mailiqmenu = function (method) {
    if (methods[method]) {
      return methods[method].apply(
        this,
        Array.prototype.slice.call(arguments, 1)
      );
    } else if (typeof method === "object" || !method) {
      return methods.init.apply(this, arguments);
    } else {
      $.error(
        "Метод с именем " + method + " не существует для jQuery.mailiqmenu"
      );
    }
  };
})(jQuery);
