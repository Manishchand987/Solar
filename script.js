function calc(){
let a=parseFloat(document.getElementById('acres').value)||0;
let capacity=a*400;
let units=capacity*1500;
let revenue=units*4;
document.getElementById('result').innerHTML=
`<h3>Estimated Results</h3>
<p>Plant Capacity: <b>${capacity.toFixed(0)} kW</b></p>
<p>Annual Generation: <b>${units.toLocaleString()} kWh</b></p>
<p>Estimated Revenue (@₹4/unit): <b>₹${revenue.toLocaleString()}</b></p>`;
}
document.getElementById('contactForm').addEventListener('submit',function(e){
e.preventDefault();
document.getElementById('msg').textContent="Thank you! Your inquiry has been recorded (demo mode).";
this.reset();
});
calc();
