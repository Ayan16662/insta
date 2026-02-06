var arr = [
  {
    name: "Your Story",
    dp: "mystory.jpeg",
    
    myStory: true
  },
    {
    name: "sarthack.sharma",
    dp: "image copy.png",
    story: "image.png"
  },
  {
    name: "virat.kohli",
    dp: "vk.jpeg",
    story: "kohli.jpeg"
  },
  {
    name: "critiano",
    dp: "ronaldo.png",
    story: "ronaldo1.png"
  },
  {
    name: "iam_srk",
    dp: "srk.png",
    story: "srk1.jpeg"
  }
];


var storiyan = document.querySelector("#storiyans");
var fullscreen = document.querySelector("#fullscreen");
var heart = document.querySelector(".heart");

/* Render stories */
var clutter = "";
arr.forEach(function (elem, idx) {
  clutter += `
    <div class="story">
      <img data-index="${idx}" src="${elem.dp}">
    </div>
  `;
});
storiyan.innerHTML = clutter;

/* Open story */
storiyan.addEventListener("click", function (e) {
  if (e.target.tagName === "IMG") {
    var index = e.target.dataset.index;

    fullscreen.style.display = "block";
    fullscreen.style.backgroundImage = `url(${arr[index].story})`;

    setTimeout(() => {
      fullscreen.style.display = "none";
    }, 3000);
  }
});

/* Double tap like */
fullscreen.addEventListener("dblclick", function () {
  heart.classList.add("active");

  setTimeout(() => {
    heart.classList.remove("active");
  }, 900);
});
var footer = document.querySelector(".footer");

/* Open story */
storiyan.addEventListener("click", function (e) {
  if (e.target.tagName === "IMG") {
    var index = e.target.dataset.index;

    fullscreen.style.display = "block";
    fullscreen.style.backgroundImage = `url(${arr[index].story})`;

    // HIDE FOOTER
    footer.style.display = "none";

    setTimeout(() => {
      fullscreen.style.display = "none";

      // SHOW FOOTER AGAIN
      footer.style.display = "flex";
    }, 3000);
  }
});

/* Double tap like */
fullscreen.addEventListener("dblclick", function () {
  heart.classList.add("active");

  setTimeout(() => {
    heart.classList.remove("active");
  }, 900);
});
var clutter = "";

arr.forEach(function (elem, idx) {
  clutter += `
    <div class="story-box">
      <div class="story ${elem.myStory ? "my-story" : ""}">
        <img data-index="${idx}" src="${elem.dp}">
        ${elem.myStory ? `<i class="ri-add-circle-fill add-icon"></i>` : ""}
      </div>
      <p class="story-name">${elem.name}</p>
    </div>
  `;
});

storiyan.innerHTML = clutter;


