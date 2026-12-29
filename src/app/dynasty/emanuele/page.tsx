import { pageMetadata } from "../../../seo";
import { DriverPage } from "../../../components/driver-page";

export const metadata = pageMetadata("/dynasty/emanuele", {
  title: "Emanuele Ademaro Massa",
  description: "Emanuele Ademaro Massa, the third generation of the Massa racing dynasty."
});

export default function EmanuelePage() {
  return <DriverPage slug="emanuele" />;
}
