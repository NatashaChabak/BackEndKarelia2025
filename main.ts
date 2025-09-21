
const container = document.getElementById("array-container")!;
let array: number[] = [];
let stopRequested = false;
let arraySize = 25;


function generateArray() {
  array = Array.from({ length: arraySize }, () => Math.floor(Math.random() * 300));
  renderArray();
}


function renderArray(highlight: { comparing?: number[], swapping?: number[], sorted?: number[] } = {}) {
  container.innerHTML = "";

  array.forEach((value, index) => {
    const barWrapper = document.createElement("div");
    barWrapper.classList.add("bar-wrapper");

    const label = document.createElement("div");
    label.classList.add("bar-label");
    label.textContent = value.toString();

    const bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = `${value}px`;

    if (highlight.comparing?.includes(index)) {
      bar.classList.add("comparing");
    } else if (highlight.swapping?.includes(index)) {
      bar.classList.add("swapping");
    } else if (highlight.sorted?.includes(index)) {
      bar.classList.add("sorted");
    }

    barWrapper.appendChild(label);
    barWrapper.appendChild(bar);
    container.appendChild(barWrapper);
  });
}


function v0_renderArray(highlight: { comparing?: number[], swapping?: number[], sorted?: number[] } = {}) {
  container.innerHTML = "";

  array.forEach((value, index) => {
    const bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = `${value}px`;

    if (highlight.comparing?.includes(index)) {
      bar.classList.add("comparing");
    } else if (highlight.swapping?.includes(index)) {
      bar.classList.add("swapping");
    } else if (highlight.sorted?.includes(index)) {
      bar.classList.add("sorted");
    }

    container.appendChild(bar);
  });
}


async function bubbleSort() {
  stopRequested = false;

  for (let i = 0; i < array.length; i++) {
    for (let j = 0; j < array.length - i - 1; j++) {
      if (stopRequested) return;

      renderArray({ comparing: [j, j + 1] });
      await new Promise(r => setTimeout(r, 100));

      if (array[j] > array[j + 1]) {
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
        renderArray({ swapping: [j, j + 1] });
        await new Promise(r => setTimeout(r, 100));
      }
    }
    renderArray({ sorted: [array.length - i - 1] });
    renderArray({ sorted: array.map((_, i) => i) });
  }
}



(window as any).startSort = () => bubbleSort();

(window as any).restart = () => generateArray();

(window as any).stopSort = () => {
  stopRequested = true;
};

(window as any).addLenght = () => {
  if (arraySize < 35) {
    arraySize +=1;
    generateArray();
  }
};

(window as any).reduceLenght = () => {
  if (arraySize > 5) {
    arraySize -=1;
    generateArray();
  }
};


generateArray();


