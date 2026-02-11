/*
----------------------------------------
Bubble Sort Implementation
----------------------------------------
*/

function bubbleSort(arr) {

    for (let i = 0; i < arr.length - 1; i++) {

        for (let j = 0; j < arr.length - 1 - i; j++) {

            if (arr[j] > arr[j + 1]) {

                // Swap elements
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;

            }
        }
    }

    return arr;
}


let array = [6, 45, 35, 45, 3, 6, 8, 43, 2];

console.log("Sorted Array:", bubbleSort(array));
