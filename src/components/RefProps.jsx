import { useRef, forwardRef } from "react";

// Input component teat accept a ref prop
const CustomInput = forwardRef(({ label, placeholder, className }, ref) => {
  return (
    <div className="mb-4">
      <label className="block text-gray-700 font-medium mb-2">{label}</label>
      <input
        ref={ref}
        type="text"
        placeholder={placeholder}
        className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
      />
    </div>
  )
})

CustomInput.displayName = 'CustomInput';

function RefProps() {
  const inputRef = useRef("Shreya")
  const secondInputRef = useRef("Mishra")
  const focusInput = () => {
    inputRef.current?.focus();

  }
  const getInputValue = () => {
    if (inputRef.current) {
      alert(`Input value : ${inputRef.current.value}`)
    }
  }
  const clearInput = () => {
    if (inputRef.current) {
      inputRef.current.value = ''
      inputRef.current.focus()
    }
  }
  const focusSecondInput = () => {
    secondInputRef.current?.focus();

  }
  return (
    <section className="font-semibold p-8 bg-white rounded-xl shadow-lg"> RefProps
      <h2>Using Refs with Props</h2>
      <p className="text-gray-600">This example demonstrates how to use refs with custom components and pass them as props.</p>
      <div>
        <div>
          <h3></h3>
          <CustomInput ref={inputRef}
            label="First input with ref"
            placeholder="Type something"
          />
          <CustomInput ref={secondInputRef}
            label="Second input with ref"
            placeholder="Type something else"
          />
          <div className="flex flex-wrap gap-3 mt-4">
            <button
              className="px-4 py-2 bg-blue-500 text-white rounded-lg " onClick={focusInput}>Focus First input</button>
            <button className="px-4 py-2 bg-green-500 text-white rounded-lg " onClick={getInputValue}>Get Value</button>
            <button className="px-4 py-2 bg-red-500 text-white rounded-lg " onClick={clearInput}>Clear Input</button>
            <button className="px-4 py-2 bg-purple-500 text-white rounded-lg " onClick={focusSecondInput}>Focus Second Input</button>
          </div>
        </div>
      </div>
    </section>
  );

}

export default RefProps;