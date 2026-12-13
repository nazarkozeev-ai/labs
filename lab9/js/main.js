"use strict";
const output = document.querySelector('#results');
function show(title, lines) {
  console.group(title);
  const section=document.createElement('section'); section.className='result';
  const h=document.createElement('h2'); h.textContent=title; section.append(h);
  const pre=document.createElement('pre'); pre.textContent=lines.join('\n'); section.append(pre); output.append(section);
  lines.forEach(line=>console.log(line)); console.groupEnd();
}
// Завдання 1: var піднімається як undefined; let і const до ініціалізації перебувають у TDZ.
{
 const lines=[];
 lines.push('a до оголошення: '+String(a)); // undefined
 var a=10;
 try { lines.push('b до оголошення: '+b); } catch(e){ lines.push('b до оголошення: '+e.name); } // ReferenceError
 let b=20;
 try { lines.push('c до оголошення: '+c); } catch(e){ lines.push('c до оголошення: '+e.name); } // ReferenceError
 const c=30;
 lines.push(`Після ініціалізації: a=${a}, b=${b}, c=${c}`);
 show('Завдання 1 — Hoisting',lines);
}
// Завдання 2: var доступна у функції, let і const — тільки всередині if.
function testScope(){
 const lines=[];
 if(true){ var x=5; let y=10; const z=15; lines.push(`У блоці: x=${x}, y=${y}, z=${z}`); }
 lines.push('x після if: '+x); // 5
 try { lines.push('y після if: '+y); } catch(e){lines.push('y після if: '+e.name);} // ReferenceError
 try { lines.push('z після if: '+z); } catch(e){lines.push('z після if: '+e.name);} // ReferenceError
 show('Завдання 2 — Scope',lines);
}
testScope();
// Завдання 3: + конкатенує рядок; - та арифметика перетворюють значення на числа.
show('Завдання 3 — Приведення типів',[
 '5 + "5" = '+(5+'5'), // 55
 '"5" - 2 = '+('5'-2), // 3
 'true + false = '+(true+false), // 1
 'null + 1 = '+(null+1), // 1
 'undefined + 1 = '+(undefined+1), // NaN
 '0 == false = '+(0==false), // true
 '0 === false = '+(0===false) // false
]);
// Завдання 4: const забороняє переприсвоєння, але не зміну властивостей.
{
 const person={name:'John',age:30};
 person.age=31; person.city='New York';
 const lines=['Після змін: '+JSON.stringify(person)];
 try { person={name:'Alice',age:25}; } catch(e){ lines.push('Переприсвоєння const: '+e.name); } // TypeError
 Object.freeze(person);
 try { person.age=32; } catch(e){ lines.push('Зміна після Object.freeze(): '+e.name); } // TypeError у strict mode
 lines.push('Після freeze: '+JSON.stringify(person));
 show('Завдання 4 — const та Object.freeze()',lines);
}
// Завдання 5: typeof null повертає "object" — історична особливість JavaScript.
function checkType(value){ return typeof value; }
show('Завдання 5 — checkType()',[
 'checkType(10) = '+checkType(10),
 'checkType("Hello") = '+checkType('Hello'),
 'checkType(null) = '+checkType(null),
 'checkType(undefined) = '+checkType(undefined),
 'checkType([]) = '+checkType([])
]);
