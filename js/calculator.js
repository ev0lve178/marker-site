/* ============================================
   MARKER — calculator.js
   Калькулятор стоимости фулфилмента (v3)
   Раскрывающиеся секции, toggle-переключатели,
   sticky-карточка итогов
   ============================================ */

var PRICES = {
  receiving: 8,
  storageDayPerUnit: 0.30,
  assemblyPerOrder: 45,
  labelingPerUnit: 7,
  chzPerUnit: 12,
  chzRemarkPerUnit: 15,
  returnProcess: 65,
  returnRepack: 25,
  boxAssembly: 180,
  deliveryPerBox: 350,
  unitsPerBox: 30
};

var services = {
  storage: true,
  packing: true,
  chestnyznak: false,
  returns: false,
  delivery: false
};

function fmt(n) {
  return Math.round(n).toLocaleString('ru-RU');
}

function toggleSection(head) {
  var section = head.closest('.calc-section');
  var body = section.querySelector('.calc-section-body');
  section.classList.toggle('open');
  if (body) body.classList.toggle('hidden', !section.classList.contains('open'));
}

function toggleService(toggle, key) {
  services[key] = !services[key];
  toggle.classList.toggle('active', services[key]);
  var section = toggle.closest('.calc-section');
  var body = section.querySelector('.calc-section-body');
  if (services[key]) {
    section.classList.add('open');
    if (body) body.classList.remove('hidden');
  }
  updateCalc();
}

function updateCalc() {
  var skuEl = document.getElementById('sku');
  var unitsEl = document.getElementById('units');
  var ordersEl = document.getElementById('orders');
  var returnPctEl = document.getElementById('return-pct');
  var deliveriesEl = document.getElementById('deliveries');

  var sku = skuEl ? parseInt(skuEl.value) : 100;
  var units = unitsEl ? parseInt(unitsEl.value) : 500;
  var orders = ordersEl ? parseInt(ordersEl.value) : 300;
  var returnPct = returnPctEl ? parseInt(returnPctEl.value) : 15;
  var deliveries = deliveriesEl ? parseInt(deliveriesEl.value) : 4;

  // Обновить отображаемые значения ползунков
  var skuOut = document.getElementById('sku-out');
  var unitsOut = document.getElementById('units-out');
  var ordersOut = document.getElementById('orders-out');
  var returnPctOut = document.getElementById('return-pct-out');
  var deliveriesOut = document.getElementById('deliveries-out');

  if (skuOut) skuOut.textContent = fmt(sku);
  if (unitsOut) unitsOut.textContent = fmt(units);
  if (ordersOut) ordersOut.textContent = fmt(orders);
  if (returnPctOut) returnPctOut.textContent = returnPct + '%';
  if (deliveriesOut) deliveriesOut.textContent = deliveries;

  var receiving = 0, storage = 0, assembly = 0, labeling = 0;
  var chz = 0, returns = 0, delivery = 0;

  if (services.storage) {
    receiving = units * PRICES.receiving;
    storage = units * PRICES.storageDayPerUnit * 30;
  }

  if (services.packing) {
    assembly = orders * PRICES.assemblyPerOrder;
    labeling = orders * PRICES.labelingPerUnit;
  }

  if (services.chestnyznak) {
    chz = orders * PRICES.chzPerUnit;
  }

  if (services.returns) {
    var returnUnits = Math.round(orders * returnPct / 100);
    returns = returnUnits * (PRICES.returnProcess + PRICES.returnRepack);
  }

  if (services.delivery) {
    var boxes = deliveries * Math.max(1, Math.ceil(orders / deliveries / PRICES.unitsPerBox));
    delivery = boxes * (PRICES.boxAssembly + PRICES.deliveryPerBox);
  }

  var total = receiving + storage + assembly + labeling + chz + returns + delivery;
  var perOrder = orders > 0 ? total / orders : 0;

  // Обновить карточку итогов
  var sumReceiving = document.getElementById('sum-receiving');
  var sumStorage = document.getElementById('sum-storage');
  var sumAssembly = document.getElementById('sum-assembly');
  var sumLabeling = document.getElementById('sum-labeling');
  var sumChz = document.getElementById('sum-chestnyznak');
  var sumReturns = document.getElementById('sum-returns');
  var sumDelivery = document.getElementById('sum-delivery');
  var sumTotal = document.getElementById('sum-total');
  var sumPer = document.getElementById('sum-per');

  if (sumReceiving) sumReceiving.textContent = services.storage ? fmt(receiving) + ' \u20BD' : '\u2014';
  if (sumStorage) sumStorage.textContent = services.storage ? fmt(storage) + ' \u20BD' : '\u2014';
  if (sumAssembly) sumAssembly.textContent = services.packing ? fmt(assembly) + ' \u20BD' : '\u2014';
  if (sumLabeling) sumLabeling.textContent = services.packing ? fmt(labeling) + ' \u20BD' : '\u2014';
  if (sumChz) sumChz.textContent = services.chestnyznak ? fmt(chz) + ' \u20BD' : '\u2014';
  if (sumReturns) sumReturns.textContent = services.returns ? fmt(returns) + ' \u20BD' : '\u2014';
  if (sumDelivery) sumDelivery.textContent = services.delivery ? fmt(delivery) + ' \u20BD' : '\u2014';

  if (sumTotal) sumTotal.innerHTML = fmt(total) + ' <span>\u20BD</span>';
  if (sumPer) sumPer.textContent = '\u223C' + fmt(perOrder) + ' \u20BD за заказ';

  // Стилизация неактивных строк
  document.querySelectorAll('.calc-line-value').forEach(function(el) {
    el.classList.toggle('zero', el.textContent === '\u2014');
  });
}

function scrollToCta() {
  var el = document.getElementById('cta');
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  } else {
    alert('Для получения точного расчёта свяжитесь с нами:\nТелефон: +7 (495) 123-45-67\nTelegram: @marker_fulfillment');
  }
}

// Начальный расчёт при загрузке
document.addEventListener('DOMContentLoaded', function() {
  updateCalc();
});
