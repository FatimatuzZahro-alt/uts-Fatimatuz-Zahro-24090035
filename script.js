function login(){
    const email= document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const err = document.getElementById("error");

    err.classList.add("hidden");

    if(email === "" || password === ""){
        err.textContent = "Email dan password tidak boleh kosong!";
        err.classList.remove("hidden");
        return;
    }

    alert("Login Sukses!")

    window.location.href = "dashboard.html";
}

const summary = {
    totalProduk: 120,
    totalSales: 85,
    totalRevenue: 12500000
};

function loadSummary() {
    document.getElementById("total-produk").textContent = summary.totalProduk;
    document.getElementById("total-sales").textContent = summary.totalSales;
    document.getElementById("total-revenue").textContent = summary.totalRevenue.toLocaleString("id-ID");

}
document.addEventListener("DOMContentLoaded", loadSummary)

const products = [
    {id:1, name:"Kopi Gayo", price: 25000,stock:50},
    {id:2, name:"Teh Hitam", price: 18000,stock:30},
    {id:3, name:"Coklat Aceh", price: 30000,stock:20}
];
const tbody = document.getElementById("isiTable");

products.forEach((p, i) => {
    const icon = (i < 2)
        ? `
            <button class="btn-edit text-black hover:bg-gray-200 p-2 rounded" data-id="${p.id}">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="w-5 h-5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M16.862 3.487a2.25 2.25 0 013.182 3.182L7.125 19.587l-4.5 1.5 1.5-4.5L16.862 3.487z" />
            </svg>
        `
        : `
            <button class="btn-delete text-black hover:bg-gray-200 p-2 rounded" data-id="${p.id}">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="w-5 h-5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 7h12M9 7V4h6v3m-7 0v12a2 2 0 002 2h4a2 2 0 002-2V7H8z" />
            </svg>
        `;

    tbody.innerHTML += `
        <tr>
            <td class="px-6 py-4">${i + 1}</td>
            <td class="px-6 py-4">${p.name}</td>
            <td class="px-6 py-4">${p.price}</td>
            <td class="px-6 py-4">${p.stock}</td>
            <td class="px-6 py-4">
                ${icon}
            </td>
        </tr>
    `;
});

document.querySelectorAll(".btn-delete").forEach(btn => {
    btn.addEventListener("click", () => {
        const id = btn.dataset.id;

        if (confirm("Yakin hapus produk ini?")) {
            alert("Produk dengan ID " + id + " telah dihapus!");

            btn.closest("tr").remove();
        }
    });
});

document.querySelectorAll(".btn-edit").forEach(btn => {
    btn.addEventListener("click", () => {
        const id = btn.dataset.id;

        alert("Edit produk dengan ID: " + id);
    });
});