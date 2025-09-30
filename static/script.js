// Child Vaccines (Kenya EPI Schedule)
const childVaccines = [
  { age: "At Birth", vaccine: "BCG,  OPV 0" },
  { age: "6 weeks", vaccine: "OPV 1, Pentavalent 1, PCV10 (1), Rotavirus 1" },
  { age: "10 weeks", vaccine: "OPV 2, Pentavalent 2, PCV10 (2), Rotavirus 2" },
  { age: "14 weeks", vaccine: "OPV 3, Pentavalent 3, PCV10 (3), IPV" },
  { age: "9 months", vaccine: "Measles-Rubella 1, Yellow Fever" },
  { age: "18 months", vaccine: "Measles-Rubella 2" }
];

document.addEventListener("DOMContentLoaded", () => {
  const btnChildVaccines = document.getElementById("btn-child-vaccines");
  const childSection = document.getElementById("child-vaccines-section");
  const childList = document.getElementById("child-vaccines-list");

  btnChildVaccines.addEventListener("click", () => {
    // Toggle section visibility
    childSection.style.display = 
      childSection.style.display === "none" ? "block" : "none";

    // Populate list only once
    if (childList.innerHTML === "") {
      childVaccines.forEach(v => {
        const li = document.createElement("li");
        li.innerHTML = `<strong>${v.age}</strong>: ${v.vaccine}`;
        childList.appendChild(li);
      });
    }
  });
});























document.addEventListener("DOMContentLoaded", () => {
  const btnStock = document.getElementById("btn-vaccines-stock");
  const stockSection = document.getElementById("vaccines-stock-section");
  const stockList = document.getElementById("vaccines-stock-list");

  btnStock.addEventListener("click", () => {
    // Toggle section
    stockSection.style.display = 
      stockSection.style.display === "none" ? "block" : "none";

    // Fetch stock data
    fetch("/api/vaccines_stock")
      .then(res => res.json())
      .then(data => {
        stockList.innerHTML = ""; // clear previous
        if (data.length === 0) {
          stockList.innerHTML = "<li>No vaccines available in stock</li>";
        } else {
          data.forEach(v => {
            const li = document.createElement("li");
            li.innerHTML = `<strong>${v.name}</strong> — ${v.quantity > 0 ? v.quantity + " doses" : "<span style='color:red;'>Out of Stock</span>"}`;
            stockList.appendChild(li);
          });
        }
      })
      .catch(err => {
        console.error("Error fetching stock:", err);
        stockList.innerHTML = "<li style='color:red;'>Error loading stock data</li>";
      });
  });
});



























document.addEventListener("DOMContentLoaded", () => {
  const btnMissing = document.getElementById("btn-vaccines-missing");
  const missingSection = document.getElementById("vaccines-missing-section");
  const missingList = document.getElementById("vaccines-missing-list");

  btnMissing.addEventListener("click", () => {
    // Toggle section visibility
    missingSection.style.display =
      missingSection.style.display === "none" ? "block" : "none";

    // Fetch missing vaccines
    fetch("/api/vaccines_missing")
      .then(res => res.json())
      .then(data => {
        missingList.innerHTML = ""; // Clear old list
        if (data.length === 0) {
          missingList.innerHTML = "<li>✅ All vaccines are in stock</li>";
        } else {
          data.forEach(name => {
            const li = document.createElement("li");
            li.innerHTML = `<span style="color:red;"><strong>${name}</strong> — Missing</span>`;
            missingList.appendChild(li);
          });
        }
      })
      .catch(err => {
        console.error("Error fetching missing vaccines:", err);
        missingList.innerHTML =
          "<li style='color:red;'>⚠️ Error loading missing vaccines</li>";
      });
  });
});

































document.addEventListener("DOMContentLoaded", () => {
  const btnAddChild = document.getElementById("btn-add-child");
  const addChildSection = document.getElementById("add-child-section");
  const addChildForm = document.getElementById("add-child-form");
  const childMessage = document.getElementById("child-message");

  // Toggle form visibility
  btnAddChild.addEventListener("click", () => {
    addChildSection.style.display =
      addChildSection.style.display === "none" ? "block" : "none";
  });

  // Handle form submission
  addChildForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const childData = {
      child_name: document.getElementById("child-name").value,
      dob: document.getElementById("dob").value,
      mother: document.getElementById("mother").value,
      gender: document.getElementById("gender").value,
      residence: document.getElementById("residence").value,
      father: document.getElementById("father").value
    };

    fetch("/api/add_child", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(childData),
    })
      .then((res) => res.json())
      .then((data) => {
        childMessage.textContent = data.message;
        addChildForm.reset(); // clear form
      })
      .catch((err) => {
        console.error("Error:", err);
        childMessage.style.color = "red";
        childMessage.textContent = "⚠️ Failed to add child";
      });
  });
});































document.addEventListener("DOMContentLoaded", () => {
  const upcomingList = document.getElementById("upcoming-list");

  fetch("/api/upcoming_vaccines")
    .then(res => res.json())
    .then(data => {
      upcomingList.innerHTML = ""; // clear

      if (data.length === 0) {
        upcomingList.innerHTML = "<li>🎉 No upcoming vaccines</li>";
      } else {
        data.forEach(v => {
          const li = document.createElement("li");
          li.innerHTML = `<strong>${v.child}</strong> → ${v.vaccine} (Due: ${v.due_date})`;
          upcomingList.appendChild(li);
        });
      }
    })
    .catch(err => {
      console.error("Error fetching upcoming vaccines:", err);
      upcomingList.innerHTML = "<li style='color:red;'>⚠️ Error loading data</li>";
    });
});












document.addEventListener("DOMContentLoaded", () => {
  const dueTodayList = document.getElementById("due-today-list");

  fetch("/api/due_today")
    .then(res => res.json())
    .then(data => {
      dueTodayList.innerHTML = ""; // Clear previous

      if (data.length === 0) {
        dueTodayList.innerHTML = "<li>✅ No vaccines scheduled for today</li>";
      } else {
        data.forEach(v => {
          const li = document.createElement("li");
          li.innerHTML = `<strong>${v.child}</strong> → ${v.vaccine} (Today: ${v.due_date})`;
          dueTodayList.appendChild(li);
        });
      }
    })
    .catch(err => {
      console.error("Error fetching today's vaccines:", err);
      dueTodayList.innerHTML = "<li style='color:red;'>⚠️ Error loading today's vaccines</li>";
    });
});








document.addEventListener("DOMContentLoaded", () => {
  const overdueList = document.getElementById("overdue-list");

  fetch("/api/overdue_vaccines")
    .then(res => res.json())
    .then(data => {
      overdueList.innerHTML = ""; // Clear list

      if (data.length === 0) {
        overdueList.innerHTML = "<li>🎉 No overdue vaccines</li>";
      } else {
        data.forEach(v => {
          const li = document.createElement("li");
          li.innerHTML = `<span style="color:red;"><strong>${v.child}</strong> → ${v.vaccine} (Missed: ${v.due_date})</span>`;
          overdueList.appendChild(li);
        });
      }
    })
    .catch(err => {
      console.error("Error fetching overdue vaccines:", err);
      overdueList.innerHTML =
        "<li style='color:red;'>⚠️ Error loading overdue vaccines</li>";
    });
});











// Show vaccines
function showVaccines(type) {
  const list = document.getElementById(`${type}-vaccines`);
  list.innerHTML = "";
  vaccines[type].forEach(v => {
    let li = document.createElement("li");
    li.textContent = v;
    list.appendChild(li);
  });
  list.style.display = list.style.display === "block" ? "none" : "block";
}

// Open form
function openForm(type) {
  document.getElementById("memberForm").style.display = "flex";
  document.getElementById("vaccineType").value = type;
}

// Close form
function closeForm() {
  document.getElementById("memberForm").style.display = "none";
}

// Submit form
document.getElementById("addMemberForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    age: document.getElementById("age").value,
    idNumber: document.getElementById("idNumber").value,
    vaccine: document.getElementById("vaccine").value,
    date: document.getElementById("date").value,
    type: document.getElementById("vaccineType").value
  };

  console.log("Submitting member:", data);

  // Later: send to backend
  // fetch("/api/add_member", {
  //   method: "POST",
  //   headers: {"Content-Type": "application/json"},
  //   body: JSON.stringify(data)
  // }).then(res => res.json()).then(response => {
  //   alert("✅ Member added successfully!");
  //   closeForm();
  // });
  
  alert("✅ Member data captured (ready to send to backend).");
  closeForm();
});









































