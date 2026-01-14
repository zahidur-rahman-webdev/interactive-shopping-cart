function handelProductChange(product, isIncrease) {
  const productInput = document.getElementById(product + `-count`);
  const productCount = parseInt(productInput.value);

  let newProductCount = productCount;

  if (isIncrease == true) {
    newProductCount = productCount + 1;
  }

  if (isIncrease == false && productCount > 1) {
    newProductCount = productCount - 1;
  }
  productInput.value = newProductCount;

  console.log(newProductCount);

  if (product == `phone`) {
    productTotal = newProductCount * 800;
  } else {
    productTotal = newProductCount * 649;
  }
  document.getElementById(product + `-total`).innerText = productTotal;
  handelCheackOut();
}

function handelCheackOut() {
  const phoneCount = parseInt(document.getElementById(`phone-count`).value);
  const steamDeckCount = parseInt(
    document.getElementById(`steam_deck-count`).value
  );
  const totalPrice = phoneCount * 800 + steamDeckCount * 649;

  document.getElementById(`sub_total`).innerText = totalPrice;

  const tax = Math.round(totalPrice * 0.0635);
  document.getElementById(`tax`).innerText = tax;

  const grandTotal = totalPrice + tax;
  document.getElementById(`grand_total`).innerText = grandTotal;
}
