function shortcut(s1, s2) {
  // your code here
	s1 = s1.trim();
	s2 = s2.trim();
	
	if(s1 == "" || s2 == "") return "";

	const sc = "";
	sc += s1.toUpperCase()[0];
	sc += s2.toUpperCase()[0];

	console.log(sc);
}

// Do not change the code below.
const s1 = prompt("Enter s1:");
const s2 = prompt("Enter s2:");
alert(shortcut(s1, s2));
