

const display = document.getElementById('display');

function appendToDisplay(input) {
    display.value += input;

}
function clearDisplay() {
    display.value = '';
}

function calculate() {
    try {
        display.value = eval(display.value);
    }   
     catch (error) {
        display.value = 'Error';
    }

}




// كود قد يفشل
// try
// } catch (error) {
// معالجة الخطأ
// } finally {

// كود سيتم تنفيذه بغض النظر عن أي شيء
// console.log("يتم تنفيذ كود التنظيف دائمًا.");

// }









