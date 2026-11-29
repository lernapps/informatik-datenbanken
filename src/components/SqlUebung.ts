// TODO(app-templates sql): Verweis entfernen, sobald die Vorlage die Typen von virtual.d.ts selbst einbindet.
// oxlint-disable-next-line typescript/triple-slash-reference -- die Typen der virtuellen Module von engines: [sql] liegen als globale Deklaration unter node_modules, die tsconfig der App liest nur src/ (Fund an app-templates)
/// <reference path="../../node_modules/@lernapps/app-templates/runtime/explainer/engines/virtual.d.ts" />
// The logic of SqlUebung.vue, an SQL exercise: the runtime's sqlExercise (dec-vetted-engine). A task is one of the
// block's tasks, by its number; the build runs its solution and typical mistakes on the database shown and on the
// hidden one, and check compares a learner's results on both with the solution's.
import { sqlExercise } from "@lernapps/app-templates/explainer/engines/sql-logic";

export type { SqlProps, SqlTask, SqlTaskProps } from "@lernapps/app-templates/explainer/engines/sql-logic";

export const { generate, check, solution, wrong, reason, describe, about, unanswered } = sqlExercise(["de", "en"]);
