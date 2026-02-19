import { Route, Router, useParams } from "@solidjs/router";

import { createResource, Show } from "solid-js";

type PageInfo = {
	pageId: string;
	title: string;
};

const Page = () => {
	const params = useParams();

	const [pageInfo] = createResource(async () => {
		const sfx = (params.sfx ?? "").replace(".html", "");
		const pageId = `${params.pfx}/${sfx}`;
		console.log("pageId:", pageId);
		return Promise.resolve({
			pageId,
			title: `Page ${pageId}`,
		} as PageInfo);
	});

	return (
		<div class="page">
			<Show when={pageInfo()}>{(pageInfo) => <h1>{pageInfo().title}</h1>}</Show>
		</div>
	);
};

type AppProps = {
	url?: string;
};

export const App = (props: AppProps) => {
	return (
		<Router url={props.url}>
			<Route path="/page/:pfx/:sfx" component={Page} />
		</Router>
	);
};
