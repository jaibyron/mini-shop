import { BorderedView } from "../../BorderedView";
import { AppButton, CommonStyles, showAlert, SubHeading } from "../Common";
import { Spacer } from "../../Spacer";
import { View, Text, StyleSheet, TextInput } from "react-native";
import { useState } from "react";

type Data = { key: string; value: string };
type PageData = { id: number; fields: Data[] };
type FormValues = Record<string, string>;
type PageProps = {
  data: PageData;
  values: FormValues;
  onChangeField: (key: string, text: string) => void;
};

type ReviewProps = {
  values: FormValues;
};

const formPages: PageData[] = [
  {
    id: 1,
    fields: [
      { key: "firstname", value: "" },
      { key: "middlename", value: "" },
      { key: "lastname", value: "" },
    ],
  },
  {
    id: 2,
    fields: [{ key: "email", value: "" }],
  },
  {
    id: 3,
    fields: [
      { key: "firstLineAddress", value: "" },
      { key: "postcode", value: "" },
    ],
  },
];

export function Exercise16() {
  const [currentPage, setCurrentPage] = useState(0);
  const isReview = currentPage === formPages.length - 1;

  // Every field's text, keyed by field key, e.g. { firstname: "Yusuf", ... }.
  // Starts from the values in formPages (the lazy initialiser runs only once).
  const [values, setValues] = useState<FormValues>(() =>
    Object.fromEntries(
      formPages.flatMap((page) =>
        page.fields.map((field) => [field.key, field.value]),
      ),
    ),
  );

  // Copy the previous values and replace just this one key.
  function updateField(key: string, text: string) {
    //console.log(`key${key}, string:${text}`);
    setValues((prev) => ({ ...prev, [key]: text }));
  }

  return (
    <BorderedView>
      <SubHeading
        text="Exercise 16: Multi-Step Form Wizard"
        detail="Build a 3-step form (Personal Info → Address → Review)."
      />
      <Spacer />
      {isReview ? (
        <Review values={values} />
      ) : (
        <Page
          data={formPages[currentPage]}
          values={values}
          onChangeField={updateField}
        />
      )}
      <Spacer />
      <View key={formPages[currentPage].id} style={styles.buttonRow}>
        {currentPage !== 0 && (
          <AppButton
            title="Back"
            onPress={() => {
              setCurrentPage((p) => p - 1);
            }}
          />
        )}
        {currentPage < formPages.length - 1 && (
          <AppButton
            title="Next"
            onPress={() => {
              setCurrentPage((p) => p + 1);
            }}
          />
        )}
      </View>
      <Spacer />
      <AppButton
        title="Debug"
        onPress={() => {
          console.log(values);
        }}
      />
    </BorderedView>
  );
}

function Page({ data, values, onChangeField }: PageProps) {
  return (
    <View>
      {data.fields.map((field) => (
        <TextInput
          key={field.key}
          style={[CommonStyles.textInput, { margin: 8 }]}
          placeholder={field.key}
          value={values[field.key] ?? ""}
          onChangeText={(text) => onChangeField(field.key, text)}
        />
      ))}
    </View>
  );
}

function Review({ values }: ReviewProps) {
  return (
    <View>
      <Spacer />
      <Text>{getFormData(values)}</Text>
    </View>
  );
}

function getFormData(values: FormValues): string {
  let message = "";

  for (const page of formPages) {
    for (const data of page.fields) {
      message = message + `${data.key}:${values[data.key]}\n`;
    }
  }

  const x = formPages
    .flatMap((page) => page.fields)
    .map((f) => `${f.key}: ${values[f.key]}`)
    .join("\n");

  return x;
}

const styles = StyleSheet.create({
  buttonRow: {
    flexDirection: "row",
    gap: 20,
  },
});
