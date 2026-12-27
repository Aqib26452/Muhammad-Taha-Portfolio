export default function List({ items }) {
  return (
    <ul className="list-disc pl-3.5">
      {items.map((item) =>
        typeof item === "string" ? (
          <li key={item}>{item}</li>
        ) : (
          <li key={item.text}>
            <span className="font-medium">{item.text}</span>
            <ul className="list-[circle] pl-7">
              {item.sub.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </li>
        ),
      )}
    </ul>
  );
}
