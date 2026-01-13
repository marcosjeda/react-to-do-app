import type { ButtonHTMLAttributes } from "react";

export type MyButtonProps = {
  buttonStyle: 'success' | 'danger' | 'warning' | 'info'
}

export default function MyButton({ buttonStyle, ...props} : MyButtonProps & ButtonHTMLAttributes<HTMLButtonElement>) {

  return (
    <button type="button" className="rounded-sm py-2 px-4 font-bold text-white bg-blue-500 hover:bg-blue-600 cursor-pointer" { ...props }>
      { props.children }
    </button>
  );
}