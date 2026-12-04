/**************************20261204 TIL 과제하며 처리 */

/**
 * q1.js에서 다음 순서로 작성하세요.
 *
 */

//1. querySelector로 제목(#cafe-title)을, querySelectorAll로 메뉴(.menu) 전체를 가져오세요.
const cafeTitle = document.querySelector("#cafe-title");
const menus = document.querySelectorAll(".menu");
//2. 제목의 textContent와 메뉴 개수(length)를 콘솔에 출력하세요.
console.log(cafeTitle.textContent);
console.log(menus.length);
// 오늘의 메뉴 4
//3. forEach로 메뉴를 1. 아메리카노 형식으로 출력하세요. 힌트: forEach((menu, index) => ...)처럼 두 번째 매개변수로 순서(0부터 시작)를 받을 수 있습니다.
menus.forEach((menu, index) => console.log(`${index + 1}. ${menu.textContent}`));
//4. 제목을 "KANT 카페 메뉴판"으로 바꾸세요.
cafeTitle.textContent = "KANT 카페 메뉴판";
//5. 카페라떼(두 번째 메뉴)에 classList.add()로 best 클래스를 추가하세요.
menus[1].classList.add("best");
//6. 녹차라떼(네 번째 메뉴)에 classList.toggle()로 soldout 클래스를 붙이고, classList.contains()로 결과를 출력하세요.
menus[3].classList.toggle("soldout");
console.log(`녹차라떼 품절 여부: ${menus[3].classList.contains("soldout")}`);
//7. createElement로 class="menu"인 <li>아이스티</li>를 만들어 목록 맨 뒤에 추가하세요.
let createLi = document.createElement("li");
createLi.classList.add("menu");
createLi.textContent = "아이스티";
document.querySelector(".menu-list").append(createLi);
//8. 바닐라라떼(세 번째 메뉴)를 remove()로 삭제하세요.
menus[3].remove();
//9 #notice에 innerHTML로 "<b>NEW</b> 아이스티 출시!"를 넣으세요.
document.querySelector("#notice").innerHTML = "<b>NEW</b> 아이스티 출시!";
//10. `.menu`를 **다시 선택해** 최종 메뉴 수를 출력하세요.
console.log(`최종 메뉴 수: ${document.querySelectorAll(".menu").length}`);

/******************************************************************************************************* */
/**
 *  수량 버튼 (click 이벤트)
 *
 */

// 1. 가격 PRICE = 4500과 수량 qty = 0을 선언하세요. 수량은 바뀌므로 let을 씁니다.
let PRICE = 4500,
    qty = 0;
// 2. 화면의 수량(#qty)과 합계(#total)를 바꾸는 render() 함수를 만드세요. 합계는 toLocaleString("ko-KR")로 쉼표를 넣어 9,000원처럼 표시합니다.

function render(qty) {
    const qtyD = document.querySelector("#qty"),
        totalD = document.querySelector("#total");
    // let cnt = qty ? qty : Number(qtyD.textContent);
    qtyD.textContent = qty;
    totalD.textContent = `${(qty * PRICE).toLocaleString("ko-KR")}원`;
}

// 3.+ 버튼을 누르면 수량을 1 늘리고 render()를 호출한 뒤, 콘솔에 event.target.id와 수량을 출력하세요.
// 4.- 버튼도 같은 방식으로 만드세요. 단, 수량이 0이면 아무것도 하지 않고
document.querySelectorAll("button").forEach((btn, idx) => {
    btn.addEventListener("click", (evt) => {
        if (evt.target.id.includes("plus")) {
            qty++;
            render(qty);
        } else {
            if (qty > 0) {
                qty--;
                render(qty);
            }
        }
        //확인 시나리오: +를 3번 누른 뒤 -를 1번 누르세요. 이어서 -를 3번 더 누르세요.
        console.log(`${evt.target.id} ${qty}`);
    });
});

// 요청사항 글자 수 (input 이벤트)
// 5. 요청사항을 입력할 때마다 #req-len에 현재 글자 수/30을 표시하세요.
// 6. 글자 수가 25 이상이면 #req-len에 warn 클래스를 붙이고, 25 미만이면 떼세요.
// 힌트: classList.toggle("warn", 조건)은 조건이 true면 클래스를 붙이고 false면 뗍니다.
const request = document.querySelector("#request");
const reqLen = document.querySelector("#req-len");
request.addEventListener("input", (evt) => {
    let textLength = evt.target.value.length;
    // if (textLength >= 25) evt.target.classList.add("warn");
    // else evt.target.classList.remove("warn");
    evt.target.classList.toggle("warn", textLength >= 25);
    reqLen.textContent = `${textLength}/30`;
});

/********************************************************* */
/**
 * 문제 3. 주문 폼 제출하기
 */

// 1. 주문 목록을 담을 orders를 빈 배열로 선언하세요. 새 배열로 바꿔 넣으므로 let을 씁니다
let orders = [];

// 2. 폼 요소를 form 변수에 저장한 뒤 submit 이벤트를 등록하고 event.preventDefault()로 새로고침을 막으세요.
const orderForm = document.querySelector("#order-form");
const fromBtn = document.querySelector("button");
const orderMsg = document.querySelector("#order-msg");
const orderList = document.querySelector("#order-list");

orderForm.addEventListener("submit", (evt) => {
    evt.preventDefault();
    // 3. Object.fromEntries(new FormData(form))로 입력값을 객체 data로 만드세요.
    const data = Object.fromEntries(new FormData(orderForm));
    // 4. 객체 스프레드로 data에 주문번호 no(orders.length + 1)를 더한 order 객체를 만드세요.
    let order = { no: `${orders.length + 1}`, ...data };
    // 5. 배열 스프레드로 기존 orders에 order를 더한 새 배열을 만들어 orders에 다시 넣으세요. push()를 쓰지 않습니다.
    orders = [...orders, order];
    // 6. #order-msg에 김칸트님, 카페라떼 2잔 주문 완료! (주문번호 1) 형식으로 표시하세요.
    let msg = `${order.customer}님, ${order.menu} ${order.qty}잔 주문 완료! (주문번호 ${order.no})`;
    orderMsg.textContent = msg;
    // 7 . createElement로 <li>를 만들어 #1 김칸트 - 카페라떼 x 2 형식으로 #order-list에 추가하세요.
    const liMain = document.createElement("li");
    liMain.textContent = `#${order.no} ${order.customer} - ${order.menu} x ${order.qty}`;
    orderList.append(liMain);
    // 8. 콘솔에 orders.length와 typeof order.qty를 출력하세요.
    console.log(orders.length, typeof order.qty);
    // 9. form.reset()으로 입력칸을 비우세요.
    orderForm.reset();
});

/********************************************************** */
/**
 *  문제 4. 주문 데이터 안전하게 다루기
 *
 */

// ① try / catch / finally

// 1. 문자열을 받아 JSON.parse()로 객체로 변환하는 parseOrder(text) 함수를 만드세요.
// - 성공하면 변환된 객체를 반환합니다.
// - 실패하면 `catch`에서 `"주문 읽기 실패:"`와 `error.name`을 출력하고 `null`을 반환합니다.
// - 성공하든 실패하든 `finally`에서 `"주문 데이터 확인 끝"`을 출력합니다.
function parseOrder(text) {
    try {
        return JSON.parse(text);
    } catch (error) {
        console.log("주문 읽기 실패:", error.name);
        return null;
    } finally {
        console.log("주문 데이터 확인 끝");
    }
}
// 2. 다음 두 문자열을 parseOrder() 함수에 전달하고 결과를 각각 order1, order2에 저장하세요.
const text1 = '{"menu":"카페라떼","qty":2,"customer":{"name":"김칸트"}}';
const text2 = "{menu: 카페라떼}";
let order1 = parseOrder(text1),
    order2에 = parseOrder(text2);

// ② 옵셔널 체이닝(?.)과 널 병합(??)
// 3. ?.와 ??를 사용해 다음 값을 콘솔에 한 줄씩 출력하세요.
// 출력할 항목	                    값이 없을 때
// order1의 고객 이름	                비회원
console.log(order1?.customer?.name ?? "비회원");
// order1의 고객 전화번호(phone)	연락처 없음
console.log(order1?.customer?.phone ?? "연락처 없음");
// order2의 메뉴	                주문 없음
console.log(order1?.customer?.menu ?? "주문없음");

// ③ throw new Error
// 1. 다음 조건을 만족하는 `usePoint(point, price)` 함수를 만드세요.
function usePoint(point, price) {
    //     - 결제 금액이 보유 포인트보다 크면 `throw new Error("포인트가 부족합니다.")`를 실행합니다.
    if (price > point) throw new Error("결제 실패: 포인트가 부족합니다.");
    else return `남은포인트 :${point - price}P`; //  그렇지 않으면 남은 포인트를 반환합니다.
}
// 2. `try / catch`를 사용하여 다음 두 함수를 차례대로 호출하세요. 성공하면 `"남은 포인트: ...P"` 형식으로 출력하고, 실패하면 `catch`에서 `"결제 실패:"`와 `error.message`를 출력하세요.
try {
    console.log(usePoint(10000, 4500));
} catch (error) {
    return console.log(error.message);
}
try {
    console.log(usePoint(10000, 20000));
} catch (error) {
    return console.log(error.message);
}
/********************************************************** */
/**
 *  문제 5. 커피 만들기 비동기 처리
 *
 */

// ① 비동기 실행 순서 확인하기
// 다음 코드를 작성하고 실행하여 출력 순서를 확인하세요.
// console.log("주문 접수");

// setTimeout(() => {
//     console.log("커피 완성");
// }, 1000);

// console.log("다음 손님 받기");

// ② async / await 사용하기
// ①번 코드를 실행해 확인한 뒤 주석 처리하고, 다음 makeCoffee() 함수는 제공된 코드를 그대로 사용하세요.
// 커피를 만드는 비동기 함수
function makeCoffee(menu, ms) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (menu === "") {
                // 주문 실패
                reject(new Error("메뉴를 선택해 주세요"));
            } else {
                // 주문 성공
                resolve(`${menu} 완성`);
            }
        }, ms);
    });
}

// 다음 요구사항을 만족하는 async function main()을 작성하세요.
// 1."커피 주문 시작"을 출력하세요.
console.log("커피 주문 시작");
// 2. await를 사용해 아메리카노를 주문하고 결과를 출력하세요.
console.log(await makeCoffee("아메리카노", 1000));
// 3. 아메리카노가 완성되면 await를 사용해 카페라떼를 주문하고 결과를 출력하세요.
console.log(await makeCoffee("카페라떼", 1500));
// 4. 마지막으로 await를 사용해 메뉴를 선택하지 않은 주문을 실행하세요.
// 5. 주문을 처리하는 코드를 try 안에 작성하고, catch에서 "주문 실패:"와 error.message를 출력하세요.
try {
    await makeCoffee("", 500);
} catch (error) {
    console.log("주문 실패:", error.message);
}
// 6 main() 함수를 호출하세요.
// main();  에러 때문에 주석처리 합니다..

/** 도전 과제 (선택) fetch 사용하기 */

//  async / await와 fetch()를 사용해 다음 URL에서 데이터를 가져오세요.
const url = "https://jsonplaceholder.typicode.com/todos/1";
async function main(url) {
    const response = await fetch(url);
    const data = await response.json();
    console.log(`title:${data.title} completed:${data.completed}`);
}
await main(url);
