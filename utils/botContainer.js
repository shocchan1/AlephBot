import {
    ContainerBuilder,
    MessageFlags,
    SeparatorBuilder,
    SeparatorSpacingSize,
    TextDisplayBuilder
} from "discord.js";
import { createChildLogger } from "./log.js";
import { config } from "../config/configurations.js";

const log = createChildLogger({
    system: 'discordComponentsV2',
    module: 'BotContainer'
});

export class BotContainer extends ContainerBuilder {
    constructor(color = config.discord.accentColor) {
        super();

        if (typeof color !== 'number') {
            log.warn({ color }, 'Invalid color provided to BotContainer constructor. Falling back to default accent color');
            color = config.discord.accentColor;
        }

        this.setAccentColor(color);
    }

    setSeparator({ spacing = SeparatorSpacingSize.Small, divider = true } = {}) {
        this.addSeparatorComponents(
            new SeparatorBuilder()
                .setSpacing(spacing)
                .setDivider(divider)
        );
        return this;
    }

    setText(text) {
        if (typeof text !== 'string') {
            log.warn({ text }, 'Invalid text provided. Text must be a string');
            return this;
        }

        this.addTextDisplayComponents(
            new TextDisplayBuilder()
                .setContent(text)
        );
        return this;
    }

    toPayload({ ephemeral = false } = {}) {
        if (ephemeral) {
            return {
                components: [this],
                flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral]
            }
        } else {
            return {
                components: [this],
                flags: MessageFlags.IsComponentsV2
            }
        }
    }

    toUpdatePayload() {
        return {
            components: [this],
            flags: MessageFlags.IsComponentsV2
        }
    }
}