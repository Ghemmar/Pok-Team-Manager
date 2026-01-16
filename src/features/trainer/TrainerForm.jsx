import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { setTrainer } from "./trainerSlice";

function TrainerForm() {
  const dispatch = useDispatch();
  const trainer = useSelector((state) => state.trainer.info);

  return (
    <Formik
      initialValues={{
        firstName: trainer?.firstName || "",
        lastName: trainer?.lastName || "",
        email: trainer?.email || "",
        age: trainer?.age || "",
        description: trainer?.description || "",
        favoriteType: trainer?.favoriteType || "",
      }}
      validationSchema={Yup.object({
        firstName: Yup.string().required("Requis"),
        lastName: Yup.string().required("Requis"),
        email: Yup.string().email("Email invalide").required("Requis"),
        age: Yup.number().min(10).required("Requis"),
        description: Yup.string().min(20).max(200).required(),
        favoriteType: Yup.string().required(),
      })}
      onSubmit={(values) => {
        dispatch(setTrainer(values));
      }}
    >
      <Form className="max-w-md mx-auto p-6 space-y-3">
        <Field name="firstName" placeholder="Prénom" className="input" />
        <ErrorMessage name="firstName" />

        <Field name="lastName" placeholder="Nom" className="input" />
        <ErrorMessage name="lastName" />

        <Field name="email" placeholder="Email" className="input" />
        <ErrorMessage name="email" />

        <Field name="age" type="number" placeholder="Âge" className="input" />
        <ErrorMessage name="age" />

        <Field as="textarea" name="description" placeholder="Description" />
        <ErrorMessage name="description" />

        <Field as="select" name="favoriteType">
          <option value="">Type préféré</option>
          <option value="fire">Feu</option>
          <option value="water">Eau</option>
          <option value="grass">Plante</option>
        </Field>

        <button
          type="submit"
          className="bg-red-600 text-white w-full py-2 rounded"
        >
          Enregistrer
        </button>
      </Form>
    </Formik>
  );
}

export default TrainerForm;
