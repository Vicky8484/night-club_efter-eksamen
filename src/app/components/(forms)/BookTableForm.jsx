"use client";
import {useForm, Controller} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {BookTableForms} from "@/app/components/(forms)/schema/BookTablZodSchema";
import {useEffect, useState, useRef} from "react";
import {useTableStore} from "@/app/store/useTableStore";
import SubmitBtn from "@/app/components/(knapper)/SubmitBtn";
import EventDropdown from "@/app/components/(dropdown)/BookTablesDropDown";

export default function BookTableForm({events, initialEventId}) {
  const formRef = useRef(null);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    reset,
    formState: {errors},
  } = useForm({
    resolver: zodResolver(BookTableForms),
    defaultValues: {
      eventId: initialEventId || "",
    },
  });

  const selectedEventId = watch("eventId");
  const selectedEvent = events.find(
    (event) => String(event.id) === String(selectedEventId),
  );

  const setSelectedTable = useTableStore((state) => state.setSelectedTable);
  const selectedTable = useTableStore((state) => state.selectedTable);
  const setSelectedDate = useTableStore((state) => state.setSelectedDate);
  const setSelectedEventTitle = useTableStore(
    (state) => state.setSelectedEventTitle,
  );
  const addBookedTable = useTableStore((state) => state.addBookedTable);

  const [status, setStatus] = useState(null);
  const [submits, setSubmit] = useState(0);

  useEffect(() => {
    if (selectedTable) {
      setValue("table", String(selectedTable));
    }
  }, [selectedTable, setValue]);

  useEffect(() => {
    if (selectedEvent) {
      const dateOnly = selectedEvent.date.slice(0, 10);
      setValue("date", dateOnly);
      setSelectedDate(dateOnly);
      setSelectedEventTitle(selectedEvent.title);
    }
  }, [selectedEvent, setValue, setSelectedDate, setSelectedEventTitle]);

  useEffect(() => {
    if (selectedTable) {
      formRef.current?.scrollIntoView({behavior: "smooth", block: "center"});
    }
  }, [selectedTable]);

  const [isSuccess, setIsSuccess] = useState(false);

  const onSubmit = async (data) => {
    setSubmit((n) => n + 1);

    try {
      const res = await fetch(
        "https://night-club-api-2026-1nvc.onrender.com/reservations",
        {
          method: "POST",
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify(data),
        },
      );

      if (!res.ok) {
        const result = await res.json();
        setIsSuccess(false);
        setStatus(
          result.error?.details?.[0]?.message ||
            "Something went wrong, your reservation has not been placed :(",
        );
        return;
      }
      setIsSuccess(true);
      setStatus("Good job, you reserved a table!");
      reset({
        eventId: selectedEventId,
        date: selectedEvent?.date.slice(0, 10),
        name: "",
        email: "",
        table: "",
        guests: "",
        phone: "",
        comment: "",
      });

      setSelectedTable(null);
      addBookedTable({table: String(data.table), date: data.date});
    } catch (error) {
      setIsSuccess(false);
      setStatus("Your reservation failed :( try again");
    }
  };

  return (
    <section>
      <div
        ref={formRef}
        className="flex flex-col md:flex-row gap-4 md:items-center"
      >
        <label className="sr-only" htmlFor="eventId">
          Choose an Event
        </label>
        <Controller
          name="eventId"
          control={control}
          render={({field}) => (
            <EventDropdown
              events={events}
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
        {errors.eventId && <p>{errors.eventId.message}</p>}
        {!selectedEventId && (
          <p className="p-3 w-full md:w-fit flex bg-(--accent2)/75 text-foreground/75">
            Please choose an event first!
          </p>
        )}
      </div>

      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="my-8 grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <div>
          <label className="sr-only" htmlFor="fname">
            Your name:
          </label>
          <input
            disabled={!selectedEventId}
            className="w-full border-2 p-2 focus:outline-none focus:border-(--accent1) transition-colors duration-800 ease-in-out"
            placeholder="Your Name"
            type="text"
            id="fname"
            {...register("name")}
          />
          {errors.name && (
            <p
              role="alert"
              className="rounded-b p-2 w-full
         flex mx-auto justify-center items-center text-center
        bg-red-400 text-foreground"
            >
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label className="sr-only" htmlFor="Email">
            Your Email:
          </label>
          <input
            disabled={!selectedEventId}
            className="w-full border-2 p-2 focus:outline-none focus:border-(--accent1) transition-colors duration-800 ease-in-out"
            placeholder="Your Email"
            type="email"
            id="Email"
            {...register("email")}
          />
          {errors.email && (
            <p
              role="alert"
              className="rounded-b p-2 w-full
         flex mx-auto justify-center items-center text-center
        bg-red-400 text-foreground"
            >
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label className="sr-only" htmlFor="Tblnr">
            Table Number:
          </label>
          <input
            readOnly
            disabled={!selectedEventId}
            className="w-full border-2 p-2 focus:outline-none focus:border-(--accent1) transition-colors duration-800 ease-in-out"
            placeholder="Click on a table above"
            type="number"
            id="Tblnr"
            {...register("table")}
          />
          {errors.table && (
            <p
              role="alert"
              className="rounded-b p-2 w-full
         flex mx-auto justify-center items-center text-center
        bg-red-400 text-foreground"
            >
              {errors.table.message}
            </p>
          )}
        </div>

        <div>
          <label className="sr-only" htmlFor="NrOfGuest">
            Number Of Guests:
          </label>
          <input
            min={1}
            max={8}
            disabled={!selectedEventId}
            className="w-full border-2 p-2 focus:outline-none focus:border-(--accent1) transition-colors duration-800 ease-in-out"
            placeholder="Number of Guests"
            type="number"
            id="NrOfGuest"
            {...register("guests")}
          />
          {errors.guests && (
            <p
              role="alert"
              className="rounded-b p-2 w-full
         flex mx-auto justify-center items-center text-center
        bg-red-400 text-foreground"
            >
              {errors.guests.message}
            </p>
          )}
        </div>

        <div>
          <label className="sr-only" htmlFor="Date">
            Choose Night:
          </label>
          <input
            readOnly
            disabled={!selectedEventId}
            className="w-full border-2 p-2 focus:outline-none focus:border-(--accent1) transition-colors duration-800 ease-in-out"
            placeholder="Choose Night"
            type="date"
            id="Date"
            {...register("date")}
          />
          {errors.date && (
            <p
              role="alert"
              className="rounded-b p-2 w-full
         flex mx-auto justify-center items-center text-center
        bg-red-400 text-foreground"
            >
              {errors.date.message}
            </p>
          )}
        </div>

        <div>
          <label className="sr-only" htmlFor="YrCtNr">
            Your Contact Number:
          </label>
          <input
            disabled={!selectedEventId}
            className="w-full border-2 p-2 focus:outline-none focus:border-(--accent1) transition-colors duration-800 ease-in-out"
            placeholder="Your Contact Number"
            type="tel"
            id="YrCtNr"
            {...register("phone")}
          />
          {errors.phone && (
            <p
              role="alert"
              className="rounded-b p-2 w-full
         flex mx-auto justify-center items-center text-center
        bg-red-400 text-foreground"
            >
              {errors.phone.message}
            </p>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="sr-only" htmlFor="Comment">
            Comment:
          </label>
          <textarea
            disabled={!selectedEventId}
            className="resize-y w-full border-2 p-2 focus:outline-none focus:border-(--accent1) transition-colors duration-800 ease-in-out"
            placeholder="Your Comment"
            id="Comment"
            rows="5"
            maxLength={1000}
            {...register("comment")}
          />
          {errors.comment && (
            <p
              role="alert"
              className="rounded-b p-2 w-full
         flex mx-auto justify-center items-center text-center
        bg-red-400 text-foreground"
            >
              {errors.comment.message}
            </p>
          )}
        </div>

        <div className="md:col-span-2 flex justify-end">
          <SubmitBtn
            disabled={!selectedEventId}
            buttontxt="Reserve"
            className="w-full md:w-fit self-end"
          />
        </div>
      </form>
      {status && (
        <p
          key={submits}
          className={`mt-4 rounded p-3 ${isSuccess === true ? "timedMessageBox text-center bg-green-500 text-foreground" : "text-center bg-red-400 text-foreground"}`}
        >
          {status}
        </p>
      )}
    </section>
  );
}
