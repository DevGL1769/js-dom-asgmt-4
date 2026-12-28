// 1. Data object from the assignment
let profileDetails = {
  imgSrc: "/home/vedant/Java - FSD/JS/js-dom-asgmt4/Gemini_Generated_Image_fc3ff40b8bf96b0f.png",
  name: "Rahul Mehta",
  age: 25
};

// 2. Select the target container from the DOM (e.g., your card wrapper or root div)
const profileContainer = document.querySelector('.profile-card');

// 3. Create the elements (img, name heading, age element)
const imgEl = document.createElement('img');
const nameEl = document.createElement('h2');
const ageEl = document.createElement('h4');

// 4. Populate attributes/text from profileDetails (watch the "Age : 25" spacing)
imgEl.src = profileDetails.imgSrc;
nameEl.textContent = profileDetails.name;
ageEl.textContent = `Age: ${profileDetails.age}`;

// 5. Add CSS classes for styling (card layout, circular avatar, white text)
profileContainer.classList.add('profile-card');
imgEl.classList.add('img');

// 6. Append children to the container (and to the page if created outside)
profileContainer.append(imgEl, nameEl, ageEl);