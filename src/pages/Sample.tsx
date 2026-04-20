type SampleProps = {
  title : string;
}

export default function Sample({ title }: SampleProps) {
  return <h2>{title}</h2>;

}