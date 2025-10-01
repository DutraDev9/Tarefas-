import { ComponentProps } from "react";
import styles from "./styles.module.css";

export function Textarea({ ...rest }: ComponentProps<"textarea">) {
  return <textarea className={styles.textarea} {...rest}></textarea>;
}
