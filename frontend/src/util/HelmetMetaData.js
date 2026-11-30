import React from "react";
import { Helmet } from "react-helmet";

export default function HelmetMetaData(props) {
	let location = "/";
	let currentUrl = window.location.origin + location;
	let quote = props.quote !== undefined ? props.quote : "";
	let title = props.title !== undefined ? props.title : "秘密希特勒 Online 简体中文版";
	let image =
		props.image !== undefined
			? props.image
			: "https://live.staticflickr.com/65535/49904192417_3bf847b3f9_w.jpg";
	let description =
		props.description !== undefined
			? props.description
			: "《秘密希特勒》桌游简体中文版，支持最多10人联机与房间实时语音。";
	let hashtag =
		props.hashtag !== undefined ? props.hashtag : "#SecretHitlerOnline";
	return (
		<Helmet>
			<title>{title}</title>
			<meta charSet="utf-8" />
			<link rel="icon" href="favicon.ico" />
			<meta name="csrf_token" content="" />
			<meta property="type" content="website" />
			<meta property="url" content={currentUrl} />
			<meta
				name="viewport"
				content="width=device-width, initial-scale=1, shrink-to-fit=no"
			/>
			<meta name="msapplication-TileColor" content="#e05b2b" />
			<meta name="msapplication-TileImage" content="favicon.ico" />
			<meta name="theme-color" content="#e05b2b" />
			<meta name="_token" content="" />
			<meta property="title" content={title} />
			<meta property="quote" content={quote} />
			<meta name="description" content={description} />
			<meta property="image" content={image} />
			<meta property="og:type" content="website" />
			<meta property="og:title" content={title} />
			<meta property="og:quote" content={quote} />
			<meta property="og:hashtag" content={hashtag} />
			<meta property="og:image" content={image} />
			<meta content="image/*" property="og:image:type" />
			<meta property="og:url" content={currentUrl} />
			<meta property="og:site_name" content="秘密希特勒 Online 简体中文版" />
			<meta property="og:description" content={description} />
			<meta
				name="keywords"
				content="秘密希特勒, 桌游, 在线游戏, 阵营推理, 实时语音"
			/>
		</Helmet>
	);
}
