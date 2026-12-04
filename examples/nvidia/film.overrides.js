/* Nvidia example: the bookend S8 reuses S1's night-exterior set (it has an "empty plaza" mode after 40 s). */
FILM.scenes.find((s) => s.id === "S8").same_as = "S1";
/* keep the source line off the size card that rises on "smaller" */
(FILM.notes.find((n) => n.text.startsWith("Nvidia annual")) || {}).to = CUE("smaller", 26) - 0.1;
