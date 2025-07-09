// import React from 'react'

import { useEffect, useRef, useState } from "react";

export default function Timer() {
	const [count, setCount] = useState(0);
	const [timer, setTimer] = useState(10);
	const [max, setMax] = useState(120);
	const [isRunning, setIsRunning] = useState(false);
	const timerRef = useRef<any>(null);

	useEffect(() => {
		if (isRunning && count < timer) {
			timerRef.current = setInterval(() => {
				setCount((prevCount) => {
					if (prevCount + 1 >= timer) {
						clearInterval(timerRef.current);
						setIsRunning(false);
					}
					return prevCount + 1;
				});
			}, 1000);
		}
		return () => clearInterval(timerRef.current);
	}, [timer, count, isRunning]);

	const handleChange = (e: any) => {
		console.log("changing");
		console.log(e.target.value);

		setMax(parseInt(e.target.value));

		setTimer(parseInt(e.target.value));
	};

	const progressPercent = (count / timer) * 100;

	return (
		<div>
			Timer
			{` ${count}s`}
			<div
				className=""
				style={{
					height: 40,
					width: 300,
					background: "red",
				}}>
				<div
					className=""
					style={{
						height: "100%",
						width: `${progressPercent}%`,
						backgroundColor: "green",
						transition: "width 0.3s ease",
					}}></div>
			</div>
			<div className="">
				<input
					type="range"
					name=""
					id=""
					onChange={handleChange}
					max={120}
					min={10}
					value={timer}
				/>
			</div>
			<button
				onClick={() => {
					if (!isRunning) {
						setIsRunning(true);
					} else {
						// setTimer(max);
						setCount(0);
					}

					// setTimer(max);
					// setTimer();
				}}>
				{!isRunning ? "Start" : "Reset"}
			</button>
		</div>
	);
}
