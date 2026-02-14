function calculateMarks(ev) {
  ev.preventDefault();

  const form = document.getElementById("calculateForm");

  const maths = Number(form.maths.value);
  const english = Number(form.english.value);
  const hindi = Number(form.hindi.value);
  const science = Number(form.science.value);

  const total = maths + english + hindi + science;
  const percentage = (total / 4).toFixed(2);
 console.log(ev);
  document.getElementById("result").innerText =
    `Total: ${total} | Percentage: ${percentage}%`;
}
