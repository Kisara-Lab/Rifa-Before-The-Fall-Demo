import { useEffect, useRef, useState } from "react";
import { t } from "../engine/i18n";
export function useVoice(
  source: string | undefined,
  identity: string,
  volume: number,
  paused: boolean,
  skip: boolean,
  locale = "zh-CN",
) {
  const audio = useRef<HTMLAudioElement>();
  const [state, setState] = useState<{
    identity: string;
    ended: boolean;
    errorKind: "" | "load" | "blocked";
  }>({ identity: "", ended: false, errorKind: "" });
  useEffect(() => {
    if (!source) {
      setState({ identity, ended: true, errorKind: "" });
      return;
    }
    const element = new Audio(source);
    audio.current = element;
    element.volume = volume;
    setState({ identity, ended: false, errorKind: "" });
    let alive = true;
    const ended = () => {
      if (alive) setState({ identity, ended: true, errorKind: "" });
    };
    const error = () => {
      if (alive)
        setState({
          identity,
          ended: false,
          errorKind: "load",
        });
    };
    element.addEventListener("ended", ended);
    element.addEventListener("error", error);
    return () => {
      alive = false;
      element.pause();
      element.removeAttribute("src");
      element.load();
      element.removeEventListener("ended", ended);
      element.removeEventListener("error", error);
      if (audio.current === element) audio.current = undefined;
    };
  }, [source, identity]);
  useEffect(() => {
    if (audio.current) audio.current.volume = volume;
  }, [volume]);
  useEffect(() => {
    const element = audio.current;
    if (!element) return;
    if (skip) {
      element.pause();
      setState({ identity, ended: true, errorKind: "" });
      return;
    }
    if (paused || state.ended || state.errorKind) {
      element.pause();
      return;
    }
    let alive = true;
    void element.play().catch(() => {
      if (alive)
        setState({
          identity,
          ended: false,
          errorKind: "blocked",
        });
    });
    return () => {
      alive = false;
    };
  }, [source, identity, paused, skip, state.ended, state.errorKind]);
  return {
    playing:
      !!source &&
      state.identity === identity &&
      !state.ended &&
      !state.errorKind &&
      !paused &&
      !skip,
    pending:
      !!source &&
      !skip &&
      (state.identity !== identity || (!state.ended && !state.errorKind)),
    error:
      state.identity === identity && state.errorKind
        ? t(
            locale,
            state.errorKind === "load" ? "voice.loadError" : "voice.blockedError",
          )
        : "",
    retry: () => {
      audio.current?.load();
      setState({ identity, ended: false, errorKind: "" });
    },
    skip: () => {
      audio.current?.pause();
      setState({ identity, ended: true, errorKind: "" });
    },
    replay: () => {
      if (audio.current) audio.current.currentTime = 0;
      setState({ identity, ended: false, errorKind: "" });
    },
  };
}
