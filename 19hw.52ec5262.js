let t=document.querySelector("#get-students-btn"),e=document.querySelector(".tbody"),r=document.querySelector(".form"),a=null;async function n(){let t=await fetch("http://localhost:3000/students");if(!t.ok)throw Error(`HTTP error: ${t.status}`);return await t.json()}function o(t){e.innerHTML=t.map(({id:t,name:e,age:r,course:a,skills:n,email:o,isEnrolled:l})=>`
      <tr id="${t}">
        <td>${t}</td>
        <td class="name-td">${e}</td>
        <td class="age-td">${r}</td>
        <td class="course-td">${a}</td>
        <td class="skills-td">${n}</td>
        <td class="email-td">${o}</td>
        <td class="isEnrolled-td">${l}</td>
        <td>
          <button type="button" data-action="edit">Edit</button>
          <button type="button" data-action="delete">Delete</button>
        </td>
      </tr>
    `).join("")}async function l(t){let e={method:"POST",body:JSON.stringify(t),headers:{"Content-Type":"application/json; charset=UTF-8"}},r=await fetch("http://localhost:3000/students",e);if(!r.ok)throw Error(`HTTP error: ${r.status}`);return await r.json()}async function s(t,e){let r={method:"PUT",body:JSON.stringify(t),headers:{"Content-Type":"application/json; charset=UTF-8"}},a=await fetch(`http://localhost:3000/students/${e}`,r);if(!a.ok)throw Error(`HTTP error: ${a.status}`);return await a.json()}async function c(t){let e=await fetch(`http://localhost:3000/students/${t}`,{method:"DELETE"});if(!e.ok)throw Error(`HTTP error: ${e.status}`)}t.addEventListener("click",async()=>{try{let t=await n();o(t)}catch(t){console.error(t)}}),r.addEventListener("submit",async t=>{t.preventDefault();let e=t.currentTarget.elements,c={name:e.name.value,age:e.age.value,course:e.course.value,skills:e.skills.value,email:e.email.value,isEnrolled:e.isEnrolled.checked};try{a?(await s(c,a),a=null):await l(c);let t=await n();o(t),r.reset()}catch(t){console.error(t)}}),e.addEventListener("click",async t=>{if("BUTTON"!==t.target.nodeName)return;let e=t.target.dataset.action,l=t.target.closest("tr"),s=l.id;if("edit"===e&&(a=s,r.elements.name.value=l.querySelector(".name-td").textContent,r.elements.age.value=l.querySelector(".age-td").textContent,r.elements.course.value=l.querySelector(".course-td").textContent,r.elements.skills.value=l.querySelector(".skills-td").textContent,r.elements.email.value=l.querySelector(".email-td").textContent,r.elements.isEnrolled.checked="true"===l.querySelector(".isEnrolled-td").textContent),"delete"===e)try{await c(s);let t=await n();o(t)}catch(t){console.error(t)}});
//# sourceMappingURL=19hw.52ec5262.js.map
