"use strict";

// Use the same price validation and city formatting on both search forms.
const propertyForm = document.querySelector("[data-property-search]");
const { minPrice, maxPrice } = propertyForm.elements;

function checkPrices() {
  const reversed = minPrice.valueAsNumber > maxPrice.valueAsNumber;
  maxPrice.setCustomValidity(reversed ? "Maximum price must be at least the minimum price." : "");
}

propertyForm.addEventListener("input", checkPrices);
propertyForm.addEventListener("reset", () => maxPrice.setCustomValidity(""));
propertyForm.addEventListener("formdata", event => {
  for (const [name, value] of [...event.formData]) {
    const text = value.trim();
    if (text) event.formData.set(name, text);
    else event.formData.delete(name);
  }
});
