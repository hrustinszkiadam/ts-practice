import { electricRats, randomText } from './constants';
import type { ElectricRat } from './types';

const calcSection = document.querySelector(
	'#adding-calculator'
) as HTMLDivElement;
const randomTextSection = document.querySelector(
	'#random-text'
) as HTMLDivElement;
const electricRatsSection = document.querySelector(
	'#electric-rats'
) as HTMLDivElement;

const calcLink = document.querySelector(
	'#adding-calculator-link'
) as HTMLAnchorElement;
const randomTextLink = document.querySelector(
	'#random-text-link'
) as HTMLAnchorElement;
const electricRatsLink = document.querySelector(
	'#electric-rats-link'
) as HTMLAnchorElement;

calcLink.addEventListener('click', () => {
	calcSection.classList.remove('d-none');
	calcLink.classList.add('active');
	randomTextLink.classList.remove('active');
	electricRatsLink.classList.remove('active');
	randomTextSection.classList.add('d-none');
	electricRatsSection.classList.add('d-none');
});

randomTextLink.addEventListener('click', () => {
	calcSection.classList.add('d-none');
	calcLink.classList.remove('active');
	randomTextLink.classList.add('active');
	electricRatsLink.classList.remove('active');
	randomTextSection.classList.remove('d-none');
	electricRatsSection.classList.add('d-none');
});

electricRatsLink.addEventListener('click', () => {
	calcSection.classList.add('d-none');
	calcLink.classList.remove('active');
	randomTextLink.classList.remove('active');
	electricRatsLink.classList.add('active');
	randomTextSection.classList.add('d-none');
	electricRatsSection.classList.remove('d-none');
});

//1.
const num1Input = calcSection.querySelector('#num1') as HTMLInputElement;
const num2Input = calcSection.querySelector('#num2') as HTMLInputElement;
const resultInput = calcSection.querySelector('#result') as HTMLInputElement;

const updateResult = (): void => {
	const num1 = parseFloat(num1Input.value) || 0;
	const num2 = parseFloat(num2Input.value) || 0;
	resultInput.value = (num1 + num2).toString();
};

num1Input.addEventListener('input', updateResult);
num2Input.addEventListener('input', updateResult);

//2.
const paragraphs = randomText.split('\n');
Array.from({ length: paragraphs.length }).map((_, idx) => {
	const p = document.createElement('p');
	p.textContent = paragraphs[idx];
	randomTextSection.appendChild(p);
	return p;
});

//3.
const shinyCountP = electricRatsSection.querySelector(
	'#shiny-count'
) as HTMLParagraphElement;
const atkSumP = electricRatsSection.querySelector(
	'#attack-sum'
) as HTMLParagraphElement;
const ratList = electricRatsSection.querySelector(
	'#rat-list'
) as HTMLUListElement;

const updateStats = (): void => {
	const shinyCount = electricRats.filter((rat) => rat.shiny).length;
	const atkSum = electricRats.reduce((acc, rat) => acc + rat.atk, 0);
	shinyCountP.textContent = `Shiny electric rats: ${shinyCount}`;
	atkSumP.textContent = `Sum of attack points: ${atkSum}`;
};

const createRatLi = (rat: ElectricRat): HTMLLIElement => {
	const li = document.createElement('li');
	li.textContent = `${rat.name} - ATK: ${rat.atk} ${
		rat.shiny ? '(Shiny)' : ''
	}`;
	li.classList.add('list-group-item', 'text-center');
	return li;
};

updateStats();
electricRats.forEach((rat) => {
	const li = createRatLi(rat);
	ratList.appendChild(li);
});

const newRatForm = electricRatsSection.querySelector('form') as HTMLFormElement;

const ratNameInput = newRatForm.querySelector(
	'#rat-name-box'
) as HTMLInputElement;
const ratAtkInput = newRatForm.querySelector(
	'#rat-atk-box'
) as HTMLInputElement;
const ratShinyInput = newRatForm.querySelector(
	'#rat-shiny-box'
) as HTMLInputElement;

newRatForm.addEventListener('submit', (e) => {
	e.preventDefault();

	const atk = parseInt(ratAtkInput.value.trim(), 10);
	if (isNaN(atk) || atk <= 0) {
		alert('Please enter a valid attack value greater than 0.');
		ratAtkInput.focus();
		return;
	}
	const name = ratNameInput.value.trim();
	const shiny = ratShinyInput.checked;

	if (name.length && !isNaN(atk)) {
		const newRat = { name, atk, shiny };
		electricRats.push(newRat);
		const li = createRatLi(newRat);
		ratList.appendChild(li);
		updateStats();
		newRatForm.reset();
	}
});
