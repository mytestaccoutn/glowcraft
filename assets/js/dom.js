// DOM Manipulation Utilities

function getElementById(id) {
  return document.getElementById(id);
}

function querySelector(selector) {
  return document.querySelector(selector);
}

function querySelectorAll(selector) {
  return document.querySelectorAll(selector);
}

function addClass(element, className) {
  element?.classList.add(className);
}

function removeClass(element, className) {
  element?.classList.remove(className);
}

function toggleClass(element, className) {
  element?.classList.toggle(className);
}

function setTextContent(element, text) {
  if (element) element.textContent = text;
}

function setHTML(element, html) {
  if (element) element.innerHTML = html;
}

function setAttribute(element, attr, value) {
  element?.setAttribute(attr, value);
}

function getAttribute(element, attr) {
  return element?.getAttribute(attr);
}

function addEventListener(element, event, callback) {
  element?.addEventListener(event, callback);
}

function removeEventListener(element, event, callback) {
  element?.removeEventListener(event, callback);
}

function createElement(tag, className = '', content = '') {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (content) element.textContent = content;
  return element;
}

function appendElement(parent, child) {
  parent?.appendChild(child);
}

function prependElement(parent, child) {
  parent?.insertBefore(child, parent.firstChild);
}

function removeElement(element) {
  element?.remove();
}

function clearElement(element) {
  if (element) element.innerHTML = '';
}

function showElement(element) {
  if (element) element.style.display = '';
}

function hideElement(element) {
  if (element) element.style.display = 'none';
}

function isElementVisible(element) {
  return element?.offsetParent !== null;
}

// Get form data as object
function getFormData(formElement) {
  const formData = new FormData(formElement);
  return Object.fromEntries(formData);
}

// Set form data from object
function setFormData(formElement, data) {
  Object.keys(data).forEach((key) => {
    const input = formElement.elements[key];
    if (input) input.value = data[key];
  });
}

// Reset form
function resetForm(formElement) {
  formElement?.reset();
}

export {
  getElementById,
  querySelector,
  querySelectorAll,
  addClass,
  removeClass,
  toggleClass,
  setTextContent,
  setHTML,
  setAttribute,
  getAttribute,
  addEventListener,
  removeEventListener,
  createElement,
  appendElement,
  prependElement,
  removeElement,
  clearElement,
  showElement,
  hideElement,
  isElementVisible,
  getFormData,
  setFormData,
  resetForm,
};
