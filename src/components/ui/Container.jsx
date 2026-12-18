export default function Container({ as: Tag = 'div', className = '', children, ...props }) {
  return (
    <Tag className={`mx-auto w-full max-w-[1253px] px-5 md:px-8 xl:px-0 ${className}`} {...props}>
      {children}
    </Tag>
  );
}
