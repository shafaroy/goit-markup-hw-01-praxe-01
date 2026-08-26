import "./style.css";
import batoh from "./images/batoh.png";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <header class="header">

    <nav class="navigation">
      <button
        class="menu-toggle"
        type="button"
        aria-label="Otevřít navigační menu"
        aria-expanded="false"
      >
        ☰
      </button>

      <div class="menu-links">
        <a href="#uvod">Úvod</a>
        <a href="#projekt">O projektu</a>
        <a href="#doucovani">Doučování</a>
        <a href="#integrace">Integrační podpora</a>
        <a href="#rodice">Pro rodiče</a>
        <a href="#prihlaseni">Přihlášení</a>
        <a href="#kontakt">Kontakt</a>
      </div>
    </nav>

   <div class="hero" id="uvod">
  <div class="hero-content">
    <div class="hero-text">
      <h1>Společně k úspěšnému začátku v české škole</h1>

      <p>
        Integrační a vzdělávací podpora pro děti cizinců a jejich rodiny
      </p>
    </div>

    <div class="hero-image">
  <img src="${batoh}" alt="Školní batoh" />
</div>
  </div>
</div>
  </header>

 <main>
  <section class="about" id="projekt">
    <div class="section-container">
      <h2>O projektu</h2>

      <p class="about-intro">
        Pomáháme dětem cizinců a jejich rodinám lépe se orientovat
        v českém vzdělávacím prostředí.
      </p>

      <div class="about-content">
        <div class="about-card">
          <h3>Komu pomáháme?</h3>
          <p>
            Dětem cizinců na základních školách, nově příchozím dětem
            do České republiky a jejich rodičům.
          </p>
        </div>

        <div class="about-card">
          <h3>Jak pomáháme?</h3>
          <p>
            Nabízíme vzdělávací, adaptační a informační podporu,
            která pomáhá dětem lépe zvládat začátek i každodenní život
            v české škole.
          </p>
        </div>

        <div class="about-card">
          <h3>Naším cílem</h3>
          <p>
            Pomáhat dětem úspěšně se začlenit do českého vzdělávacího
            prostředí a podporovat jejich rodiče při orientaci
            v českém školském systému.
          </p>
        </div>
      </div>
    </div>
  </section>
  <section class="tutoring" id="doucovani">
  <div class="section-container">
    <h2>Doučování</h2>

    <p class="section-intro">
      Nabízíme individuální podporu při vzdělávání a pomoc s učivem
      podle potřeb každého dítěte.
    </p>

    <div class="tutoring-content">
      <div class="tutoring-card">
        <h3>Čeština jako druhý jazyk</h3>
        <p>
          Podpora při učení češtiny, rozvoj slovní zásoby,
          porozumění školnímu prostředí a lepší komunikace.
        </p>
      </div>

      <div class="tutoring-card">
        <h3>Matematika</h3>
        <p>
          Pomoc s pochopením učiva, procvičování, vysvětlení
          obtížných témat a podpora při domácí přípravě.
        </p>
      </div>

      <div class="tutoring-card">
        <h3>Příprava na přijímací zkoušky</h3>
        <p>
          Systematická příprava na přijímací zkoušky z matematiky
          podle individuálních potřeb žáka.
        </p>
      </div>

      <div class="tutoring-card">
        <h3>Školní informatika</h3>
        <p>
          Pomoc s porozuměním školní informatiky, digitálními
          dovednostmi a základy programování.
        </p>
      </div>
    </div>
  </div>
</section>

<section class="integration" id="integrace">
  <div class="section-container">
    <h2>Integrační podpora</h2>

    <p class="section-intro">
      Pomáháme dětem a jejich rodinám zvládat začátek života
      a vzdělávání v novém prostředí.
    </p>

    <div class="integration-content">
      <div class="integration-card">
        <h3>Adaptační podpora</h3>
        <p>
          Pomoc nově příchozím dětem při orientaci v české škole,
          školním prostředí a každodenních situacích.
        </p>
      </div>

      <div class="integration-card">
        <h3>Podpora při začlenění</h3>
        <p>
          Podpora dětí při postupném začleňování do kolektivu
          a českého vzdělávacího prostředí.
        </p>
      </div>

      <div class="integration-card">
        <h3>Psychologická podpora</h3>
        <p>
          Odborná podpora dětí a jejich rodin ve spolupráci
          s kvalifikovanou odbornicí podle její odbornosti
          a zaměření.
        </p>
      </div>
    </div>
  </div>
</section>

<section class="parents" id="rodice">
  <div class="section-container">
    <h2>Pro rodiče</h2>

    <p class="section-intro">
      Pomáháme rodičům lépe se orientovat v českém školském systému
      a získat potřebné informace pro vzdělávání jejich dětí.
    </p>

    <div class="parents-content">
      <div class="parents-card">
        <h3>Orientace ve školském systému</h3>
        <p>
          Vysvětlíme základní informace o českém školském systému,
          organizaci školního roku a důležitých pravidlech ve škole.
        </p>
      </div>

      <div class="parents-card">
        <h3>Pomoc s komunikací se školou</h3>
        <p>
          Pomůžeme rodičům lépe porozumět informacím ze školy
          a připravit se na důležitou komunikaci se školou.
        </p>
      </div>

      <div class="parents-card">
        <h3>Informace pro nově příchozí rodiny</h3>
        <p>
          Poskytneme základní informace, které mohou rodičům
          usnadnit první orientaci po příchodu do České republiky.
        </p>
      </div>

      <div class="parents-card">
        <h3>Individuální konzultace</h3>
        <p>
          Nabízíme možnost individuální konzultace podle konkrétní
          situace a potřeb dítěte a jeho rodiny.
        </p>
      </div>
    </div>
  </div>
</section>

<section class="registration" id="prihlaseni">
  <div class="section-container">
    <h2>Přihlášení</h2>

    <p class="section-intro">
      Máte zájem o doučování nebo jinou formu podpory?
      Vyplňte formulář a ozveme se vám.
    </p>

    <form class="registration-form">
      <div class="form-group">
        <label for="name">Jméno a příjmení</label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="Zadejte své jméno"
          required
        />
      </div>

      <div class="form-group">
        <label for="email">E-mail</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="vas@email.cz"
          required
        />
      </div>

      <div class="form-group">
        <label for="phone">Telefon</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          placeholder="+420 ..."
        />
      </div>

      <div class="form-group">
        <label for="service">Mám zájem o</label>

        <select id="service" name="service" required>
          <option value="">Vyberte možnost</option>
          <option value="cestina">Čeština jako druhý jazyk</option>
          <option value="matematika">Matematika</option>
          <option value="prijimacky">Příprava na přijímací zkoušky</option>
          <option value="informatika">Školní informatika</option>
          <option value="integrace">Integrační podpora</option>
          <option value="rodice">Konzultace pro rodiče</option>
          <option value="psychologicka">
            Psychologická podpora
          </option>
        </select>
      </div>

      <div class="form-group form-message">
        <label for="message">Zpráva</label>

        <textarea
          id="message"
          name="message"
          rows="5"
          placeholder="Napište nám více o své situaci nebo o tom, s čím potřebujete pomoci."
        ></textarea>
      </div>

      <button type="submit">Odeslat nezávaznou poptávku</button>
    </form>
  </div>
</section>
<section class="contact" id="kontakt">
  <div class="section-container">
    <h2>Kontakt</h2>

    <p class="section-intro">
      Máte otázky nebo potřebujete více informací?
      Neváhejte nás kontaktovat.
    </p>

    <div class="contact-content">
      <div class="contact-card">
        <h3>Kontaktujte nás</h3>

        <p><strong>E-mail:</strong> info@email.cz</p>
        <p><strong>Telefon:</strong> +420 XXX XXX XXX</p>
        <p><strong>Místo:</strong> Kvasiny a okolí</p>
      </div>

      <div class="contact-card">
        <h3>Pro koho je podpora určena?</h3>

        <p>
          Pro děti, žáky, studenty a rodiče, kteří hledají
          vzdělávací, adaptační nebo informační podporu.
        </p>
      </div>
    </div>
  </div>
</section>
</main>

<footer class="footer">
  <div class="footer-content">
    <h3>Integrační a vzdělávací projekt</h3>

    <p>
      Společně k úspěšnému začátku v české škole.
    </p>

    <p class="footer-copy">
      © 2026 Integrační a vzdělávací projekt
    </p>
  </div>
</footer>
`;
const menuToggle = document.querySelector<HTMLButtonElement>(".menu-toggle");
const menuLinks = document.querySelector<HTMLDivElement>(".menu-links");

menuToggle?.addEventListener("click", () => {
  menuLinks?.classList.toggle("active");

  const isOpen = menuLinks?.classList.contains("active");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
