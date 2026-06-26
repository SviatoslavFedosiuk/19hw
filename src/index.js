const btnRef = document.querySelector("#get-students-btn");
const tbodyRef = document.querySelector(".tbody");
const formRef = document.querySelector(".form");

let currentId = null;


btnRef.addEventListener("click", async () => {
  try {
    const students = await getStudents();
    renderStudents(students);
  } catch (error) {
    console.error(error);
  }
});

async function getStudents() {
  const res = await fetch("http://localhost:3000/students");

  if (!res.ok) {
    throw new Error(`HTTP error: ${res.status}`);
  }

  return await res.json();
}

function renderStudents(students) {
  const markup = students
    .map(({ id, name, age, course, skills, email, isEnrolled }) => {
      return `
      <tr id="${id}">
        <td>${id}</td>
        <td class="name-td">${name}</td>
        <td class="age-td">${age}</td>
        <td class="course-td">${course}</td>
        <td class="skills-td">${skills}</td>
        <td class="email-td">${email}</td>
        <td class="isEnrolled-td">${isEnrolled}</td>
        <td>
          <button type="button" data-action="edit">Edit</button>
          <button type="button" data-action="delete">Delete</button>
        </td>
      </tr>
    `;
    })
    .join("");

  tbodyRef.innerHTML = markup;
}


formRef.addEventListener("submit", async (e) => {
  e.preventDefault();

  const elem = e.currentTarget.elements;

  const data = {
    name: elem.name.value,
    age: elem.age.value,
    course: elem.course.value,
    skills: elem.skills.value,
    email: elem.email.value,
    isEnrolled: elem.isEnrolled.checked,
  };

  try {
    if (currentId) {
      await updateStudent(data, currentId);
      currentId = null;
    } else {
      await addStudent(data);
    }

    const students = await getStudents();
    renderStudents(students);

    formRef.reset();
  } catch (error) {
    console.error(error);
  }
});


async function addStudent(data) {
  const options = {
    method: "POST",
    body: JSON.stringify(data),
    headers: {
      "Content-Type": "application/json; charset=UTF-8",
    },
  };

  const res = await fetch("http://localhost:3000/students", options);

  if (!res.ok) {
    throw new Error(`HTTP error: ${res.status}`);
  }

  return await res.json();
}

tbodyRef.addEventListener("click", async (e) => {
  if (e.target.nodeName !== "BUTTON") return;

  const action = e.target.dataset.action;
  const tr = e.target.closest("tr");
  const id = tr.id;

  if (action === "edit") {
    currentId = id;

    formRef.elements.name.value =
      tr.querySelector(".name-td").textContent;

    formRef.elements.age.value =
      tr.querySelector(".age-td").textContent;

    formRef.elements.course.value =
      tr.querySelector(".course-td").textContent;

    formRef.elements.skills.value =
      tr.querySelector(".skills-td").textContent;

    formRef.elements.email.value =
      tr.querySelector(".email-td").textContent;

    formRef.elements.isEnrolled.checked =
      tr.querySelector(".isEnrolled-td").textContent === "true";
  }

  if (action === "delete") {
    try {
      await deleteStudent(id);

      const students = await getStudents();
      renderStudents(students);
    } catch (error) {
      console.error(error);
    }
  }
});

async function updateStudent(data, id) {
  const options = {
    method: "PUT",
    body: JSON.stringify(data),
    headers: {
      "Content-Type": "application/json; charset=UTF-8",
    },
  };

  const res = await fetch(
    `http://localhost:3000/students/${id}`,
    options
  );

  if (!res.ok) {
    throw new Error(`HTTP error: ${res.status}`);
  }

  return await res.json();
}

async function deleteStudent(id) {
  const res = await fetch(`http://localhost:3000/students/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error(`HTTP error: ${res.status}`);
  }
}