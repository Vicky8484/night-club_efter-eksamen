"use client";

import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from "@headlessui/react";
import {MdArrowDropDown} from "react-icons/md";

export default function EventDropdown({events = [], value, onChange}) {
  const selectedEvent = events.find((e) => String(e.id) === String(value));

  return (
    <Listbox value={value} onChange={onChange}>
      <div className="relative inline-block text-left">
        <ListboxButton className="w-full flex justify-between items-center rounded-md border-2 border-foreground/75 bg-(--subtle) hover:bg-(--color-accent-hover) px-3 py-2 text-left text-white focus focus:bg-(--accent1) active:bg-(--accent1) transition-colors duration-400 ease-in-out">
          {selectedEvent ? selectedEvent.title : "Choose an Event"}
          <MdArrowDropDown className="size-8" />
        </ListboxButton>

        <ListboxOptions
          anchor="bottom start"
          className="mt-2 w-content-fit rounded-md bg-(--subtle) hover:(--color-accent-hover) p-1 text-foreground focus ring-1 ring-white/20"
        >
          <ListboxOption
            value=""
            className="cursor-pointer rounded px-3 py-2 text-sm text-gray-400 data-focus:bg-white/10"
          >
            Choose an Event
          </ListboxOption>

          {events.map((event) => (
            <ListboxOption
              key={event.id}
              value={String(event.id)}
              className="cursor-pointer rounded px-3 py-2 text-sm data-focus:bg-(--color-accent-hover) data-selected:font-bold data-selected:bg-(--accent1)"
            >
              {event.title}
            </ListboxOption>
          ))}
        </ListboxOptions>
      </div>
    </Listbox>
  );
}
