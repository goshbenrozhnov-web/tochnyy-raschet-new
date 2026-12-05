(() => {
"use strict";
const $ = (s,r=document)=>r.querySelector(s);
const root=$("#calculator");
if(!root) return;
const tool=root.dataset.tool;
const defs={
paint:{out:(v)=>{const liters=v.area*v.coats/v.coverage*(1+v.waste/100);return ["Краски потребуется",liters.toFixed(1)+" л","Площадь × слои ÷ укрывистость + запас"]}},
wallpaper:{out:v=>{const rolls=Math.ceil(v.area*(1+v.waste/100)/v.rollArea);return ["Количество рулонов",rolls+" рул.","Площадь стен + запас ÷ площадь рулона"]}},
tile:{out:v=>{const area=v.length*v.width;const n=Math.ceil(area*(1+v.waste/100)/((v.tileLength/100)*(v.tileWidth/100)));return ["Количество плиток",n+" шт.","Площадь пола + запас ÷ площадь одной плитки"]}},
laminate:{out:v=>{const area=v.length*v.width;const packs=Math.ceil(area*(1+v.waste/100)/v.packArea);return ["Количество упаковок",packs+" уп.","Площадь комнаты + запас ÷ площадь упаковки"]}},
concrete:{out:v=>{const m=v.length*v.width*(v.depth/100)*(1+v.reserve/100);return ["Объём бетона",m.toFixed(2)+" м³","Длина × ширина × толщина + запас"]}},
mortar:{out:v=>{const kg=v.area*v.thickness*v.consumption;const bags=Math.ceil(kg/v.bag);return ["Количество мешков",bags+" шт.","Площадь × толщина × расход ÷ вес мешка; всего "+kg.toFixed(1)+" кг"]}},
room:{out:v=>{const a=v.length*v.width;return ["Площадь комнаты",a.toFixed(2)+" м²","Длина × ширина; периметр "+(2*(v.length+v.width)).toFixed(2)+" м"]}},
heating:{out:v=>{const kw=v.length*v.width*v.height*v.factor/1000;return ["Ориентировочная мощность",kw.toFixed(2)+" кВт","Объём комнаты × удельная мощность; без поправок на климат и утепление"]}},
electricity:{out:v=>{const n=v.usage*v.rate;return ["Стоимость электроэнергии",money(n),"Потребление × тариф"]}},
water:{out:v=>{const n=v.usage*v.rate;return ["Стоимость воды",money(n),"Объём × тариф; дополнительные услуги не включены"]}},
budget:{out:v=>{const n=v.income-v.fixed-v.variable;return ["Остаток за месяц",money(n),"Доход − постоянные расходы − переменные расходы"]}},
savings:{out:v=>{let balance=v.initial;const r=v.rate/1200;const months=Math.round(v.years*12);for(let i=0;i<months;i++)balance=balance*(1+r)+v.monthly;return ["Ориентировочная сумма",money(balance),"Ежемесячная капитализация, взнос в конце месяца; без налогов и комиссий"]}},
debt:{out:v=>{let b=v.balance,interest=0,m=0;const r=v.rate/1200;if(v.payment<=b*r)return ["Платёж недостаточен","Долг не погашается","Платёж должен быть выше процентов за месяц"];while(b>0.01&&m<1200){const i=b*r;interest+=i;b=Math.max(0,b+i-v.payment);m++;}return ["Срок погашения",m+" мес.","Проценты за весь срок: "+money(interest)+(m>=1200?" (достигнут предел расчёта)":"")]}},
paycheck:{out:v=>{const n=v.gross*(1-v.deduction/100);return ["Ориентировочно на руки",money(n),"Начислено − заданный процент удержаний; налоговые вычеты и местные правила не учитываются"]}},
overtime:{out:v=>{const n=v.rate*v.regular+v.rate*v.extra*v.factor;return ["Общая оплата",money(n),"Обычные часы + сверхурочные × коэффициент; проверьте требования трудового законодательства"]}},
freelance:{out:v=>{const n=(v.target+v.costs)/v.hours;return ["Минимальная ставка",money(n)+"/ч","(Желаемый доход + расходы) ÷ оплачиваемые часы; налоги и отпуск не включены"]}},
markup:{out:v=>{const p=v.cost*(1+v.markup/100);return ["Цена продажи",money(p),"Себестоимость + наценка; без прочих расходов и налогов"]}},
margin:{out:v=>{const p=v.price-v.cost;const m=v.price>0?p/v.price*100:0;return ["Валовая маржа",m.toFixed(1)+"%","Валовая прибыль "+money(p)+"; маржа = прибыль ÷ цена продажи"]}},
breakeven:{out:v=>{const c=v.price-v.variable;if(c<=0)return ["Точка безубыточности","Не рассчитана","Цена должна быть выше переменных затрат"];const units=Math.ceil(v.fixed/c);return ["Продаж для безубыточности",units+" шт.","Постоянные расходы ÷ маржинальный доход на единицу"]}},
marketplace:{out:v=>{const fee=v.price*v.fee/100;const p=v.price-v.cost-fee-v.shipping-v.ads;return ["Прибыль с единицы",money(p),"Цена − закупка − комиссия − логистика − реклама; налоги и возвраты не включены"]}}
};
function money(n){return new Intl.NumberFormat("ru-RU",{style:"currency",currency:"RUB",maximumFractionDigits:2}).format(n)}
const fields=JSON.parse(root.dataset.fields);
const form=$("#calc-form");
fields.forEach(([key,label,unit,value,step])=>{const wrap=document.createElement("label");wrap.className="field";const l=document.createElement("span");l.textContent=label;const row=document.createElement("span");row.className="input-row";const input=document.createElement("input");input.type="number";input.name=key;input.min="0";input.step=step;input.value=value;input.required=true;input.inputMode="decimal";const u=document.createElement("small");u.textContent=unit;row.append(input,u);wrap.append(l,row);form.append(wrap)});
const result=$("#result");
function calculate(){const v={};let valid=true;fields.forEach(([k])=>{const el=form.elements[k];const n=Number(el.value);if(el.value.trim()===""||!Number.isFinite(n)||n<0){el.setAttribute("aria-invalid","true");valid=false}else{el.removeAttribute("aria-invalid");v[k]=n}});if(!valid){result.hidden=false;result.innerHTML="<strong>Проверьте значения</strong><p>Введите числа не меньше нуля во все поля.</p>";return}const fn=defs[tool];if(!fn){result.textContent="Калькулятор пока недоступен.";return}const [label,value,formula]=fn.out(v);result.hidden=false;result.innerHTML="";const h=document.createElement("h2");h.textContent=label;const big=document.createElement("p");big.className="result-value";big.textContent=value;const note=document.createElement("p");note.className="result-note";note.textContent=formula;result.append(h,big,note)}
$("#calc-form").addEventListener("submit",e=>{e.preventDefault();calculate()});
$("#reset").addEventListener("click",()=>{form.reset();fields.forEach(([k,, ,v])=>form.elements[k].value=v);result.hidden=true;result.textContent=""});
$("#calc-form").addEventListener("input",()=>{if(!result.hidden)calculate()});
const copy=$("#copy");copy.addEventListener("click",async()=>{if(result.hidden)return;try{await navigator.clipboard.writeText(result.innerText);copy.textContent="Скопировано";setTimeout(()=>copy.textContent="Скопировать результат",1600)}catch{copy.textContent="Не удалось скопировать"}});
calculate();
})();