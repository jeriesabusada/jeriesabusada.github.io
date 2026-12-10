// makes the text in the text area bigger
function makeBigger() {
	document.getElementById("text").style.fontSize = "24pt";
}

// FancyShmancy = bold, blue, underlined
// BoringBetty = back to normal
function changeStyle() {
	var text = document.getElementById("text");

	if (document.getElementById("fancy").checked) {
		text.style.fontWeight = "bold";
		text.style.color = "blue";
		text.style.textDecoration = "underline";
	} else {
		text.style.fontWeight = "normal";
		text.style.color = "black";
		text.style.textDecoration = "none";
	}
}

// uppercases the text and adds -Moo to the last word of each sentence
function moo() {
	var text = document.getElementById("text");
	var str = text.value.toUpperCase();

	var parts = str.split(".");
	for (var i = 0; i < parts.length - 1; i++) {
		parts[i] = parts[i] + "-Moo";
	}

	text.value = parts.join(".");
}
