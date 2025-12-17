// ฟังก์ชันดึงข้อมูลจาก PokeAPI
async function getPokemon(nameOrId) {
    const url = `https://pokeapi.co/api/v2/pokemon/${nameOrId}`;

    try {
        const response = await fetch(url);

        if (response.status === 404) {
            throw new Error('Pokemon not found!');
        }

        const pokemon = await response.json();

        return {
            name: pokemon.name,
            id: pokemon.id,
            height: pokemon.height,
            weight: pokemon.weight,
            types: pokemon.types.map(t => t.type.name),
            base_experience: pokemon.base_experience,
            image: pokemon.sprites.front_default,
            stats: pokemon.stats.map(s => ({
                name: s.stat.name,
                value: s.base_stat
            }))
        };
    } catch (error) {
        throw error;
    }
}

// ฟังก์ชันเรียกเมื่อกดปุ่มค้นหา
async function runPokemonDemo() {
    const input = document.getElementById('pokemon-search').value.trim();
    const output = document.getElementById('fetch-output-3');
    const display = document.getElementById('pokemon-display');

    display.innerHTML = '';
    output.textContent = 'กำลังโหลดข้อมูล...';

    try {
        const pokemon = await getPokemon(input);

        output.textContent = '';

        display.innerHTML = `
            <div class="pokemon-card">
                <img src="${pokemon.image}" alt="${pokemon.name}">
                <h2>#${pokemon.id} ${pokemon.name}</h2>
                <p>Height: ${pokemon.height}</p>
                <p>Weight: ${pokemon.weight}</p>
                <p>Base Experience: ${pokemon.base_experience}</p> 
                <div class="types">
                    ${pokemon.types.map(t => `<span>${t}</span>`).join('')}
                </div>

                <div class="stats">
                    <h4>Stats</h4>
                    ${pokemon.stats.map(s =>
            `<p>${s.name}: ${s.value}</p>`
        ).join('')}
                </div>
            </div>
        `;
    } catch (error) {
        output.textContent = '❌ ไม่พบ ' +
            ' นี้';
    }
}
