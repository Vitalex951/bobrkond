type TOption = {
  value: string
  title: string
}

type TPickerGroup<T extends TOption> = {
  title: string
  name: string
  options: T[]
  selected: T
  onChange: (option: T) => void
}

export const PickerGroup = <T extends TOption>({ title, name, options, selected, onChange }: TPickerGroup<T>) => (
  <fieldset className="picker__group">
    <legend className="picker__legend">{title}</legend>
    <div className="picker__options">
      {options.map((option) => (
        <label className="picker__option" key={option.value}>
          <input
            className="picker__input"
            type="radio"
            name={name}
            value={option.value}
            checked={option.value === selected.value}
            onChange={() => onChange(option)}
          />
          <span className="picker__chip">{option.title}</span>
        </label>
      ))}
    </div>
  </fieldset>
)
