import styles from "./style.module.scss";

interface TitleProps {
  title: string | undefined;
  variant: string;
}

function Title(props: TitleProps) {
  if (props.variant === "h1") {
    return <h1 className={`${styles.title}`}>{props.title}</h1>;
  } else if (props.variant === "h2") {
    return <h2 className={`${styles.title}`}>{props.title}</h2>;
  } else if (props.variant === "h3") {
    return <h3 className={`${styles.title}`}>{props.title}</h3>;
  } else if (props.variant === "h4") {
    return <h4 className={`${styles.title}`}>{props.title}</h4>;
  } else if (props.variant === "h5") {
    return <h5 className={`${styles.title}`}>{props.title}</h5>;
  } else if (props.variant === "h6") {
    return <h6 className={`${styles.title}`}>{props.title}</h6>;
  } else {
    return <></>;
  }
}

export default Title;
