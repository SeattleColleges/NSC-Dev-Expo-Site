import { SafeAreaView, ScrollView } from "react-native";
import StudentCard from "../../components/StudentCard";

import Footer from "../../components/Footer";

export default function Test() {
  return (
    <ScrollView>
    <SafeAreaView style={{ padding: 20 }}>
      <StudentCard
        name="Bashir Abdullahi"
        description="I work on design, front-end components, and student project pages for the NSC Dev Expo Site."
      />
    </SafeAreaView>
    <Footer />
    </ScrollView>
  );
}