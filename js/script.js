document
  .getElementById("registrationForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    // Mengambil nilai dari form
    const firstName = document.getElementById("firstName").value;
    const lastName = document.getElementById("lastName").value;

    // Menggabungkan nama depan dan belakang
    const fullName = `${firstName} ${lastName}`;

    // Menampilkan hasil
    document.getElementById(
      "fullName"
    ).textContent = `Nama Lengkap: ${fullName}`;
    document.getElementById("result").style.display = "block";

    // Menampilkan log di console
    console.log(`Nama Lengkap: ${fullName}`);
  });
