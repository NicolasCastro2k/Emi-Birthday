  // ====== EDITA AQUÍ ======
  const titulo = "¡Feliz cumpleaños Navidoso, Emily!";
  const parrafos = [
    "Hola Cherry Lady jsjsjsajd.",
    "Este es un pequeño regalo simple que he estado practicando desde hace un tiempo porque es de las pocas cosas que se hacer. Ya nos conocemos hace años, hemos reido, peleado (casi nunca, es que somos geniales si que si) y sobretodo hemos crecido...Estamos titulados, creo que es de los logros más grandes que hemos tenido en nuestra vida...Siendo sincero, estoy orgulloso de ti.",
    "Es un honor para mi ser tu amigo. Ver kdramas contigo y sufrir como idiotas sjsjsj creo que es de las cosas que mas disfrutamos como tambien saludarnos muchas veces. Espero seguir escuchando tus ODIIIIIS MICROBISS, Seguir viendo tus sticker juzgandome, Riendonos por mis idioteces y tener que preocuparme porque sobrevivas un dia más, porque no eres el contacto de emergencia...Eres la emergencia misma sjsjjssj",
    "Tenemos muchas cosas por hacer señorita Emily, Quizas demasiadas pero somos unos procastinadores natos...Pero ey, ¿quien dijo que eso es malo? Sigo teniendo curiosidad de como van a progresar Odette con Sirius, Ver las pelis que tenemos pendientes...Mostrarte más cosas y que te sorprendas, eso es divertido...Feliz cumpleaños Emily, Feliz navidad y feliz prospero año nuevo. Gracias por ser mi amiga...",
    "Recuerda, todos hacemos promesas que no podemos cumplir...Pero nuestro heroe favorito dijo que esas son las mejores...",
    "y...Si no te gusto mi hulmide carta...Como dijo un sabio:",
    "DESHONOR SOBRE TODA TU FAMILIA...DESHONRADA TÚ Y DESHONRADA TU VACA(Inserta a mushu)"
  ];
  // Si quieres solo 4 fotos, borra las dos últimas líneas
  const fotos = [
    ["fotos/foto1.jpg", "the best kdrama, fue bonito, fue emotivo...pero que dolor...hay cosas que no podemos cambiar"],
    ["fotos/foto2.jpg", "La mejor peli que hemos visto, sufrimos y gwen...pero best peli...Ay Gwen...Te extrañamos"],
    ["fotos/foto3.jpg", "Esta canción me hace pensar en ti y spiderman, tu influencia igualmente aunque...The walls tambien"],
    ["fotos/foto4.jpg", "Una torta de chocolate porque se que te gusta...Pero imagina lo rico que sabe, es que no hay presupuesto"],
    ["fotos/foto5.jpg", "Leon S Kennedy encuerado, ¿Por que? porque esta bien rico y nos gusta sjsjsjs no homo, hay que apreciar lo bueno"],
    ["fotos/foto6.jpg", "Tenemos una nueva historia, sigamos con Little Tommy. Es el mejor compañero. Espero consigamos nuevas aventuras"]
  ];
  // ========================

  const $ = id => document.getElementById(id);
  $("titulo").textContent = titulo;
  parrafos.forEach(t => {
    const p = document.createElement("p");
    p.textContent = t;
    $("texto").append(p);
  });

  fotos.forEach(([src, pie], i) => {
    const tarjeta = document.createElement("button");
    tarjeta.className = "tarjeta";
    const giro = document.createElement("span");
    giro.className = "giro";
    const frente = document.createElement("span");
    frente.className = "cara frente";
    frente.textContent = "Volteame";
    const dorso = document.createElement("span");
    dorso.className = "cara dorso";
    const img = new Image();
    img.alt = pie;
    img.onerror = () => {
      const hueco = document.createElement("span");
      hueco.className = "vacia";
      hueco.textContent = "Falta " + src;
      img.replaceWith(hueco);
    };
    img.src = src;
    const texto = document.createElement("span");
    texto.className = "pie";
    texto.textContent = pie;
    dorso.append(img, texto);
    giro.append(frente, dorso);
    tarjeta.append(giro);

    // Mientras está tapada, la foto no se anuncia a los lectores de pantalla
    dorso.setAttribute("aria-hidden", "true");
    tarjeta.setAttribute("aria-label", "Voltear foto " + (i + 1));
    tarjeta.onclick = () => {
      const volteada = tarjeta.classList.toggle("volteada");
      dorso.setAttribute("aria-hidden", !volteada);
      tarjeta.setAttribute("aria-label", volteada ? pie : "Voltear foto " + (i + 1));
    };
    $("fotos").append(tarjeta);
  });

  function mostrar(id) {
    document.querySelectorAll("section").forEach(s => s.classList.toggle("activa", s.id === id));
    scrollTo(0, 0);
  }

  $("regalo").onclick = () => {
    $("regalo").classList.add("abierto");
    $("regalo").disabled = true;
    $("pista").textContent = "";
    setTimeout(() => {
      $("colgado").classList.add("baja");
      $("inicio").classList.add("bajado");
      $("regalo").style.visibility = "hidden";
      $("pista").textContent = "Un pequeño regalo traido de tu buen amigable y negro amigo Nico, traido por spiderman (de andrew, tocalo y valorame c:)";
    }, 700);
  };

  $("colgado").onclick = () => {
    $("colgado").classList.remove("baja");
    mostrar("carta");
  };
  $("continuar").onclick = () => mostrar("recuerdos");
  $("volver").onclick = () => mostrar("carta");
