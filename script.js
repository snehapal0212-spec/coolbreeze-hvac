
document.getElementById("zip-form").addEventListener("submit", function(event) {
  event.preventDefault();

  const zip = document.getElementById("zip-code").value.trim();

  if (!/^\d{5}$/.test(zip)) {
    alert("Please enter a valid 5-digit US ZIP code.");
    return;
  }

  alert("ZIP Code " + zip + " entered successfully! This is a demo website.");
});
